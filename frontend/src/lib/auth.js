import GoogleProvider from 'next-auth/providers/google';

const BACKEND_URL = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:5000'
).replace(/\/$/, '');

async function exchangeGoogleToken(idToken) {
  let lastError = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt === 0) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
      const data = await res.json();
      return { res, data };
    } catch (err) {
      lastError = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }
  throw lastError || new Error('Backend API is unreachable.');
}

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
  callbacks: {
    async signIn({ account }) {
      if (account?.provider === 'google' && account?.id_token) {
        return true;
      }
      return false;
    },
    async jwt({ token, account }) {
      if (account?.provider === 'google' && account?.id_token) {
        try {
          const { res, data } = await exchangeGoogleToken(account.id_token);

          if (!res.ok || !data?.token) {
            console.error('Backend Google auth failed:', data?.error);
            token.authError = data?.error || 'Could not sign in with backend server.';
            return token;
          }

          token.backendToken = data.token;
          token.backendUser = data.user;
          token.authError = null;
        } catch (err) {
          console.error('Failed reaching backend auth endpoint:', err.message);
          token.authError = 'Backend API is unreachable. Ensure the Express server is running.';
        }
      }
      return token;
    },
    async session({ session, token }) {
      session.backendToken = token.backendToken || null;
      session.authError = token.authError || null;
      if (token.backendUser) {
        session.user = {
          ...session.user,
          ...token.backendUser,
          image: token.backendUser.profileImage || session.user?.image || '',
        };
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
