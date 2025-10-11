import { useState } from 'react';
import { Card } from './ui/card';
import { Check, Copy } from 'lucide-react';

interface ColorSwatchProps {
  name: string;
  variable: string;
  cssClass: string;
}

export function ColorSwatch({ name, variable, cssClass }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className={`h-32 ${cssClass} relative`}>
        <button
          onClick={() => copyToClipboard(variable)}
          className="absolute top-2 right-2 p-2 bg-background/80 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
          title="Copy variable name"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </button>
      </div>
      <div className="p-4 space-y-2">
        <p className="font-medium">{name}</p>
        <code className="block text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
          {variable}
        </code>
      </div>
    </Card>
  );
}
