
import { redirect } from 'next/navigation';

export default function Home() {
  // Redirect to dashboard by default, auth context will handle role-based redirects.
  redirect('/dashboard');
}
