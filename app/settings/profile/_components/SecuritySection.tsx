'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import Requests from '@/lib/api';
import { cn } from '@/lib/utils';
import { Loader2, Shield } from 'lucide-react';
import { useState } from 'react';

interface SecuritySectionProps {
  isOtpEnabled: boolean;
  onToggleOtp: (enabled: boolean) => Promise<void>;
}

export function SecuritySection({ isOtpEnabled, onToggleOtp }: SecuritySectionProps) {
  const [enabled, setEnabled] = useState(isOtpEnabled);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggle = async (checked: boolean) => {
    setIsUpdating(true);
    try {
      const res = await Requests.Auth.updateUserSettings({ two_factor_authentication: checked });
      console.error('Failed to toggle OTP:', res.error);
      if (!res.success) {
        throw new Error(res.error);
      }
      setEnabled(checked);

      if (checked) {
        // alert('OTP has been enabled for your account. You will receive a code via email on your next login.');
      } else {
        // alert('OTP has been disabled for your account.');
      }
    } catch (error) {
      console.error('Failed to toggle OTP:', error);
      // Revert the switch state on error
      setEnabled(!checked);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="size-5" />
          Security Settings
        </CardTitle>
        <CardDescription>
          Manage your account security preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 cursor-pointer" onClick={() => handleToggle(!enabled)}>
        <div
          className={cn(
            "flex items-center justify-between space-x-4 rounded-lg border p-4 transition-all duration-300"
          )}
          // style={{
          //   boxShadow: enabled
          //     ? '0 0 0 1px rgba(248, 113, 113, 0.3), 0 0 12px rgba(248, 113, 113, 0.4), 0 4px 16px rgba(248, 113, 113, 0.2)'
          //     : '0 0 0 1px rgba(110, 231, 183, 0.3), 0 0 12px rgba(110, 231, 183, 0.4), 0 4px 16px rgba(110, 231, 183, 0.2)'
          // }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = enabled
              ? '0 0 0 1px rgba(248, 113, 113, 0.4), 0 0 20px rgba(248, 113, 113, 0.5), 0 8px 24px rgba(248, 113, 113, 0.3)'
              : '0 0 0 1px rgba(110, 231, 183, 0.4), 0 0 20px rgba(110, 231, 183, 0.5), 0 8px 24px rgba(110, 231, 183, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = 'none'
          }}
        >
          <div className="flex-1 space-y-1" >
            <Label htmlFor="otp-toggle" className="text-base font-medium cursor-pointer">
              Two-Factor Authentication (OTP)
            </Label>
            <p className="text-sm text-muted-foreground">
              Add an extra layer of security to your account by requiring a one-time passcode
              for login. You will receive the code via email.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isUpdating && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
            <Switch
              id="otp-toggle"
              checked={enabled}
              onCheckedChange={handleToggle}
              disabled={isUpdating}
            />
          </div>
        </div>

        {enabled && (
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
            <div className="flex items-start gap-3">
              <Shield className="size-5 text-primary mt-0.5 shrink-0" />
              <div className="space-y-1">
                <h4 className="text-sm font-medium text-primary">OTP is Active</h4>
                <p className="text-sm text-muted-foreground">
                  Your account is protected with two-factor authentication. You'll receive a
                  one-time code via email each time you log in.
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
