
// import { createContext, useContext, useEffect, useState } from "react";
// import { supabase } from "../supabase/supabaseClient";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Load session safely
//   useEffect(() => {
//     const load = async () => {
//       // Refresh session (يمنع log out بعد hot reload)
//       await supabase.auth.refreshSession();

//       const { data } = await supabase.auth.getUser();
//       setUser(data.user);

//       if (data.user) {
//         const { data: p } = await supabase
//           .from("user_profiles")
//           .select("*")
//           .eq("id", data.user.id)
//           .single();

//         setProfile(p);
//       }

//       setLoading(false);
//     };

//     load();

//     // Listen for auth changes
//     supabase.auth.onAuthStateChange(async (event, session) => {
//       if (session?.user) {
//         setUser(session.user);

//         const { data: p } = await supabase
//           .from("user_profiles")
//           .select("*")
//           .eq("id", session.user.id)
//           .single();

//         setProfile(p);
//       } else {
//         // If session null → try refresh
//         const { data } = await supabase.auth.getUser();
//         setUser(data.user || null);

//         if (data.user) {
//           const { data: p } = await supabase
//             .from("user_profiles")
//             .select("*")
//             .eq("id", data.user.id)
//             .single();

//           setProfile(p);
//         } else {
//           setProfile(null);
//         }
//       }
//     });
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, profile, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);


import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;

      setUser(session?.user || null);

      if (session?.user) await loadProfile(session.user.id);

      setLoading(false);
    };

    load();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session?.user) {
          setUser(session.user);
          loadProfile(session.user.id);
        } else {
          setUser(null);
          setProfile(null);
        }
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const loadProfile = async (id) => {
    const { data } = await supabase
      .from("user_profiles")
      .select("*")
      .eq("id", id)
      .single();

    setProfile(data);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);