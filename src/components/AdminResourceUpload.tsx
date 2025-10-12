import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { auth, uploadResource, db } from '../firebaseConfig';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

// Roles available for sharing (excluding admin since they see everything)
const ROLES = ['student', 'teacher', 'professional', 'client'];

export default function AdminResourceUpload() {
  const [file, setFile] = useState(null);
  const [shareType, setShareType] = useState('role');
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [isPaid, setIsPaid] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      const usersRef = collection(db, 'users');
      const q = query(usersRef, orderBy('displayName', 'asc'));
      const snapshot = await getDocs(q);
      const usersList = snapshot.docs.map(doc => ({
        uid: doc.id,
        name: doc.data().displayName || doc.data().email || 'Unknown User',
        email: doc.data().email,
        role: doc.data().role
      }));
      setUsers(usersList);
    } catch (err) {
      console.error('Error loading users:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const handleFileChange = (e) => {
    setFile(e.target.files?.[0] || null);
    setError('');
    setSuccess('');
  };

  const handleShareTypeChange = (e) => {
    setShareType(e.target.value);
    setSelectedRoles([]);
    setSelectedUsers([]);
  };

  const handleRoleSelect = (e) => {
    const options = Array.from(e.target.selectedOptions, (o) => o.value);
    setSelectedRoles(options);
  };

  const handleUserSelect = (e) => {
    const options = Array.from(e.target.selectedOptions, (o) => o.value);
    setSelectedUsers(options);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file.');
      return;
    }
    if (shareType === 'role' && selectedRoles.length === 0) {
      setError('Select at least one role.');
      return;
    }
    if (shareType === 'user' && selectedUsers.length === 0) {
      setError('Select at least one user.');
      return;
    }


    console.log('Current user:', auth.currentUser);
    console.log('User UID:', auth.currentUser?.uid);
    console.log('User email:', auth.currentUser?.email);
    
    if (!auth.currentUser) {
      setError('You must be logged in to upload files.');
      return;
    }


    setUploading(true);
    setError('');
    setSuccess('');
    setProgress(0);
    try {
      await uploadResource({
        file,
        shareType,
        selectedRoles,
        selectedUsers,
        isPaid,
        currentUser: auth.currentUser
      });
      setSuccess('File uploaded and shared successfully!');
      setFile(null);
      setSelectedRoles([]);
      setSelectedUsers([]);
      setProgress(0);
    } catch (err) {
      setError(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="p-8 w-full max-w-lg space-y-6">
        <h2 className="text-xl font-bold mb-2">Admin Resource Upload</h2>
        <div>
          <Label htmlFor="file">Select Video or PDF</Label>
          <Input
            id="file"
            type="file"
            accept="video/*,application/pdf"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </div>
        <div>
          <Label htmlFor="shareType">Share With</Label>
          <select
            id="shareType"
            value={shareType}
            onChange={handleShareTypeChange}
            className="block w-full border rounded p-2 mt-1"
            disabled={uploading}
          >
            <option value="role">Role(s)</option>
            <option value="user">User(s)</option>
          </select>
        </div>
        {shareType === 'role' ? (
          <div>
            <Label htmlFor="roles">Select Role(s)</Label>
            <select
              id="roles"
              multiple
              value={selectedRoles}
              onChange={handleRoleSelect}
              className="block w-full border rounded p-2 mt-1 min-h-24"
              disabled={uploading}
            >
              {ROLES.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple roles. Admins can see all resources.</p>
          </div>
        ) : (
          <div>
            <Label htmlFor="users">Select User(s)</Label>
            {loadingUsers ? (
              <div className="block w-full border rounded p-2 mt-1 text-gray-500">
                Loading users...
              </div>
            ) : (
              <select
                id="users"
                multiple
                value={selectedUsers}
                onChange={handleUserSelect}
                className="block w-full border rounded p-2 mt-1 min-h-24"
                disabled={uploading}
              >
                {users.map(user => (
                  <option key={user.uid} value={user.uid}>
                    {user.name} ({user.email}) - {user.role}
                  </option>
                ))}
              </select>
            )}
            <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple users</p>
          </div>
        )}
        
        <div>
          <Label htmlFor="resourceType">Resource Type</Label>
          <select
            id="resourceType"
            value={isPaid ? 'paid' : 'free'}
            onChange={(e) => setIsPaid(e.target.value === 'paid')}
            className="block w-full border rounded p-2 mt-1"
            disabled={uploading}
          >
            <option value="free">Free Resource</option>
            <option value="paid">Paid Resource</option>
          </select>
          <p className="text-xs text-gray-500 mt-1">
            {isPaid ? 'This resource will be marked as premium content' : 'This resource will be freely accessible'}
          </p>
        </div>
        
        {progress > 0 && (
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
            <div
              className="bg-primary h-2.5 rounded-full"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        )}
        {error && <div className="text-red-600">{error}</div>}
        {success && <div className="text-green-600">{success}</div>}
        <Button onClick={handleUpload} disabled={uploading} className="w-full">
          {uploading ? 'Uploading...' : 'Upload & Share'}
        </Button>
      </Card>
    </div>
  );
}
