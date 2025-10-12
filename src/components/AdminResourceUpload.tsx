import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { auth, uploadResource } from '../firebaseConfig';

// Dummy roles/users for demo. Replace with Firestore query if needed.
const ROLES = ['student', 'teacher', 'admin'];
const USERS = [
  { uid: 'user1', name: 'Alice' },
  { uid: 'user2', name: 'Bob' },
];

export default function AdminResourceUpload() {
  const [file, setFile] = useState(null);
  const [shareType, setShareType] = useState('role');
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
              className="block w-full border rounded p-2 mt-1"
              disabled={uploading}
            >
              {ROLES.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <Label htmlFor="users">Select User(s)</Label>
            <select
              id="users"
              multiple
              value={selectedUsers}
              onChange={handleUserSelect}
              className="block w-full border rounded p-2 mt-1"
              disabled={uploading}
            >
              {USERS.map(user => (
                <option key={user.uid} value={user.uid}>{user.name}</option>
              ))}
            </select>
          </div>
        )}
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
