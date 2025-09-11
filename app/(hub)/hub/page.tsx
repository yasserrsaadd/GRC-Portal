import React from 'react';
import { ProtectedComponent } from '@/components/layout/auth';

export default function page() {
  return (
    <div className='bg-page text-1 text-xl h-full'>
      page
      <ProtectedComponent
        debug
        checkType="can"
        permissions="[hub]:[view-test-component]@[platform]"
        fallback={<h1>you don&apos;t have permition</h1>}
      >
        <h1>this is protected component with can checkType</h1>
      </ProtectedComponent>
      <ProtectedComponent
        debug
        checkType="canAny"
        permissions={[
          '[hub]:[view-test-component]@[platform]',
          '[hub]:[view-test-component-2]@[platform]',
        ]}
        fallback={<h1>you don&apos;t have permition</h1>}
      >
        <h1>this is protected component with canAny checkType</h1>
      </ProtectedComponent>
      <ProtectedComponent
        debug
        checkType="canAll"
        permissions={[
          '[hub]:[view-test-component]@[platform]',
          '[hub]:[view-test-component-2]@[platform]',
        ]}
        fallback={<h1>you don&apos;t have permition</h1>}
      >
        <h1>this is protected component with canAll checkType</h1>
      </ProtectedComponent>
    </div>
  );
}
