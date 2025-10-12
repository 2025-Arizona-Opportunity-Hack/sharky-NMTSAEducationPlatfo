import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Award, Download, Share2, Check, Calendar, User } from 'lucide-react';

interface CertificateProps {
  studentName: string;
  courseName: string;
  completionDate: string;
  ceCredits: number;
  certificateId: string;
  instructorName: string;
}

export function CertificateGenerator({
  studentName,
  courseName,
  completionDate,
  ceCredits,
  certificateId,
  instructorName
}: CertificateProps) {
  const handleDownload = () => {
    // Simulate PDF download
    alert('Certificate downloaded! (This would generate a PDF in production)');
  };

  const handleShare = () => {
    // Simulate sharing
    alert('Share options opened! (This would open sharing menu in production)');
  };

  return (
    <div className="space-y-6">
      {/* Certificate Preview */}
      <Card className="overflow-hidden border-4 border-purple-200 dark:border-purple-800">
        <div className="bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-12">
          {/* Decorative Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="h-20 w-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Award className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
              Certificate of Completion
            </h1>
            <p className="text-sm text-muted-foreground">
              NMTSA Education Platform - 501(c)(3) Non-Profit Organization
            </p>
          </div>

          {/* Certificate Body */}
          <div className="max-w-2xl mx-auto space-y-6 text-center">
            <div>
              <p className="text-lg text-muted-foreground mb-2">This certifies that</p>
              <h2 className="text-3xl font-bold text-purple-900 dark:text-purple-100">
                {studentName}
              </h2>
            </div>

            <div>
              <p className="text-lg text-muted-foreground mb-2">
                has successfully completed the course
              </p>
              <h3 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {courseName}
              </h3>
            </div>

            {/* CE Credits Badge */}
            {ceCredits > 0 && (
              <div className="flex justify-center">
                <Badge className="bg-green-500 text-white text-lg px-6 py-2">
                  {ceCredits} Continuing Education Credits
                </Badge>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 pt-6 max-w-lg mx-auto">
              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>Completion Date</span>
                </div>
                <p className="font-semibold">{completionDate}</p>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-4">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-1">
                  <User className="h-4 w-4" />
                  <span>Instructor</span>
                </div>
                <p className="font-semibold text-sm">{instructorName}</p>
              </div>
            </div>

            {/* Certificate ID */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Certificate ID: {certificateId}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Verify at: nmtsa.edu/verify/{certificateId}
              </p>
            </div>

            {/* AMTA Compliance Notice */}
            {ceCredits > 0 && (
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mt-6">
                <div className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                      AMTA Approved Provider
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      This course meets AMTA continuing education requirements. Provider #NMTSA-2024.
                      Credits can be reported directly to your licensing board.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Signature Section */}
            <div className="flex justify-around items-center pt-8 border-t border-border mt-8">
              <div className="text-center">
                <div className="w-48 border-t-2 border-gray-400 mb-2"></div>
                <p className="text-sm font-semibold">Robert Martinez, LMT, NMT-C</p>
                <p className="text-xs text-muted-foreground">Education Director</p>
              </div>
              <div className="text-center">
                <div className="w-48 border-t-2 border-gray-400 mb-2"></div>
                <p className="text-sm font-semibold">Dr. Patricia Wong, DC</p>
                <p className="text-xs text-muted-foreground">Executive Director</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleDownload}
          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
          size="lg"
        >
          <Download className="h-5 w-5 mr-2" />
          Download Certificate (PDF)
        </Button>
        <Button
          onClick={handleShare}
          variant="outline"
          className="flex-1"
          size="lg"
        >
          <Share2 className="h-5 w-5 mr-2" />
          Share on LinkedIn
        </Button>
      </div>

      {/* Additional Info */}
      <Card className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
        <div className="flex gap-3">
          <Award className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0" />
          <div className="text-sm">
            <p className="font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
              Report Your CE Credits
            </p>
            <p className="text-yellow-700 dark:text-yellow-300">
              Remember to report these credits to your state licensing board. Keep this certificate
              for your records for at least 4 years as required by most licensing boards.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Certificate List Component
interface CertificateListProps {
  certificates: Array<{
    id: string;
    courseName: string;
    completionDate: string;
    ceCredits: number;
  }>;
  onViewCertificate: (certId: string) => void;
}

export function CertificateList({ certificates, onViewCertificate }: CertificateListProps) {
  const totalCredits = certificates.reduce((sum, cert) => sum + cert.ceCredits, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="p-6 bg-gradient-to-br from-purple-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm mb-1">Total CE Credits Earned</p>
            <p className="text-4xl font-bold">{totalCredits}</p>
            <p className="text-purple-100 text-sm mt-2">{certificates.length} Certificates</p>
          </div>
          <div className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Award className="h-10 w-10" />
          </div>
        </div>
      </Card>

      {/* Certificates List */}
      <div className="space-y-3">
        {certificates.map((cert) => (
          <Card
            key={cert.id}
            className="p-4 hover:shadow-lg transition-all cursor-pointer border-l-4 border-l-purple-500"
            onClick={() => onViewCertificate(cert.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="h-12 w-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{cert.courseName}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {cert.completionDate}
                    </span>
                    {cert.ceCredits > 0 && (
                      <Badge className="bg-green-500 text-white">
                        {cert.ceCredits} CE Credits
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
