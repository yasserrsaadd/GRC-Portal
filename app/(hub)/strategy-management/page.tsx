import Overview from './components/overview';
import { StratigyContextProvider } from './context';

export default function page() {
  return (
    <StratigyContextProvider>
      <Overview />
    </StratigyContextProvider>
  )
}
