import {
  createContext,
  useState,
  type Dispatch,
  type SetStateAction,
  type ReactNode,
  useEffect
} from "react";

import { jwtDecode } from "jwt-decode";

interface CurrentUserType {
  _id: string;
  name: string;
  username: string;
  photo: string;
}

interface UserContextType {
  UserToken: string | null;
  setUserToken: Dispatch<SetStateAction<string | null>>;
  myId: string | null;
  currentUser: CurrentUserType | null;
  setCurrentUser: Dispatch<SetStateAction<CurrentUserType | null>>;
}

export const UserContext = createContext<UserContextType>({
  UserToken: null,
  setUserToken: () => {},
  myId: null,
  currentUser: null,
  setCurrentUser: () => {}
});

export function UserContextProvider({
  children
}: {
  children: ReactNode;
}) {
  const [UserToken, setUserToken] = useState<string | null>(
    localStorage.getItem("userToken")
  );

  const [myId, setMyId] = useState<string | null>(null);

  const [currentUser, setCurrentUser] = useState<CurrentUserType | null>(null);

  useEffect(() => {
    if (UserToken) {
      const { user }: { user: string } = jwtDecode(UserToken);
      setMyId(user);
    } else {
      setMyId(null);
      setCurrentUser(null);
    }
  }, [UserToken]);

  return (
    <UserContext.Provider
      value={{
        UserToken,
        setUserToken,
        myId,
        currentUser,
        setCurrentUser
      }}
    >
      {children}
    </UserContext.Provider>
  );
}