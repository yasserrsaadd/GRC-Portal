import { Button } from '@/components/common';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import { useState } from 'react';

type KeywordInputProps = {
  selectedKeywords: string[];
  setSelectedKeywords: (keywords: string[]) => void;
};

const KeywordInput = ({ selectedKeywords, setSelectedKeywords }: KeywordInputProps) => {
  const [inputValue, setInputValue] = useState<string>('');

  const suggestedKeywords: string[] = [
    'Sustainability',
    'ESG',
    'Carbon Emissions',
    'Renewable Energy',
    'Waste Management',
    'Water Conservation',
    'Climate Change'
  ];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!selectedKeywords.includes(trimmed)) {
        setSelectedKeywords([...selectedKeywords, trimmed]);
      }
      setInputValue('');
    } else if (e.key === 'Backspace' && !inputValue && selectedKeywords.length > 0) {
      setSelectedKeywords(selectedKeywords.slice(0, -1));
    }
  };

  const removeKeyword = (keyword: string) => {
    setSelectedKeywords(selectedKeywords.filter((k) => k !== keyword));
  };

  const toggleKeyword = (keyword: string) => {
    if (selectedKeywords.includes(keyword)) {
      setSelectedKeywords(selectedKeywords.filter((k) => k !== keyword));
    } else {
      setSelectedKeywords([...selectedKeywords, keyword]);
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="space-y-2 border-2 border-border-muted p-3 rounded-xl">
        <div className="flex items-end gap-2">
          <div className="w-full">
            <label className="text-sm font-medium">
              Enter Key words
            </label>
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={selectedKeywords.length === 0 ? "Type and press Enter" : ""}
            />
          </div>
          <Button className="bg-primary text-white w-32 hover:bg-primary-active">
            Go
          </Button>
        </div>

        <div className="flex items-center gap-2 flex-wrap rounded-md min-h-[48px]">
          {selectedKeywords.map((keyword) => (
            <Badge
              key={keyword}
              className="px-3 py-1 rounded-full bg-primary-active"
            >
              {keyword}
              <button
                onClick={() => removeKeyword(keyword)}
                className="ml-2"
                type="button"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {suggestedKeywords.map((keyword) => {
            const isSelected = selectedKeywords.includes(keyword);
            return (
              <button
                key={keyword}
                onClick={() => toggleKeyword(keyword)}
                type="button"
                className={`hover:bg-primary/10 px-4 py-2 rounded-full text-sm transition-colors border-2 border-border-muted ${isSelected ? 'bg-primary text-white' : 'bg-bg-5 text-black'}`}
              >
                {keyword}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default KeywordInput;