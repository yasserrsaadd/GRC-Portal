import { StratigyContextProvider } from './context';
import Page from './pages';

export default function page() {
  return (
    <StratigyContextProvider>
      <Page />
    </StratigyContextProvider>
  )
}
