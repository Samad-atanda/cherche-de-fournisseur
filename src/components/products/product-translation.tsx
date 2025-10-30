"use client";

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/componentsui/select';
import { translateDescriptionAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Sparkles, Languages } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function ProductTranslation({ description }: { description: string }) {
  const [targetLanguage, setTargetLanguage] = useState('fr');
  const [translatedText, setTranslatedText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleTranslate = () => {
    setError(null);
    setTranslatedText('');
    startTransition(async () => {
      const result = await translateDescriptionAction({ text: description, targetLanguage });
      if (result.startsWith('Error:')) {
        setError(result);
      } else {
        setTranslatedText(result);
      }
    });
  };

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-accent">
          <Sparkles className="h-6 w-6" />
          <span className="font-headline">AI-Powered Translation</span>
        </CardTitle>
        <CardDescription>
          Translate this product description into another language.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-end gap-2">
            <div className="flex-grow">
              <label htmlFor="language-select" className="text-sm font-medium text-muted-foreground">Translate to</label>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger id="language-select">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">French</SelectItem>
                  <SelectItem value="de">German</SelectItem>
                  <SelectItem value="es">Spanish</SelectItem>
                  <SelectItem value="ja">Japanese</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleTranslate} disabled={isPending}>
              <Languages className="mr-2 h-4 w-4" />
              {isPending ? 'Translating...' : 'Translate'}
            </Button>
          </div>
          {isPending && <Skeleton className="h-24 w-full rounded-md" />}
          {error && !isPending && (
             <Alert variant="destructive">
                <AlertTitle>Translation Failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {translatedText && !isPending && (
            <div className="space-y-2">
              <h4 className="font-semibold">Translated Description</h4>
              <div className="text-foreground bg-background p-4 rounded-md border text-sm">
                {translatedText}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
