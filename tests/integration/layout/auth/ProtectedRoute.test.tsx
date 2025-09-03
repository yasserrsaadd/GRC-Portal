import '@/tests/emptyTest';

// TODO: Fix it after study Jest

// import { render, screen } from '@testing-library/react';
// import { usePathname } from 'next/navigation';
// import { jest } from '@jest/globals';
// import ProtectedRoute from '@/components/layout/auth/ProtectedRoute';
// import { MockAuthProvider } from '@/tests/__mocks__/MockAuthProvider.test';

// // 🧪 Mock route-permissions.json
// jest.mock('@/config/route-permissions.json', () => ({
//     default: {
//         '/dashboard': ['[hub]:[view-hub]@[platform]'],
//         '/admin': ['[admin]:[view-admin]@[platform]'],
//     },
// }));

// // 🧪 Mock next/navigation
// jest.mock('next/navigation', async () => {
//     const actual = await jest.requireActual('next/navigation');
//     return {
//         ...actual,
//         usePathname: jest.fn(),
//     };
// });

// describe('<ProtectedRoute />', () => {
//     afterEach(() => {
//         jest.clearAllMocks();
//     });

//     it('renders children when user has access', () => {
//         (usePathname as jest.Mock).mockReturnValue('/dashboard');

//         render(
//             <MockAuthProvider permissions={['[hub]:[view-hub]@[platform]']}>
//                 <ProtectedRoute>
//                     <div>✅ Allowed Page</div>
//                 </ProtectedRoute>
//             </MockAuthProvider>
//         );

//         expect(screen.getByText('✅ Allowed Page')).toBeInTheDocument();
//     });

//     it('shows access denied when user lacks permission', () => {
//         (usePathname as jest.Mock).mockReturnValue('/admin');

//         render(
//             <MockAuthProvider permissions={['[hub]:[view-hub]@[platform]']}>
//                 <ProtectedRoute>
//                     <div>❌ You should not see this</div>
//                 </ProtectedRoute>
//             </MockAuthProvider>
//         );

//         expect(screen.queryByText('❌ You should not see this')).not.toBeInTheDocument();
//         expect(screen.getByText(/you don’t have access to this page/i)).toBeInTheDocument();
//     });
// });
