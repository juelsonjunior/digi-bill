import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AvatarUpload } from "./avatarUpload";
import { IconSquareRoundedXFilled } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { auth, db } from "@/service/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
} from "firebase/auth";

export function ProfileUser({ onClose }) {
  const [profileEffetc, setProfileEffetc] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTimeout(() => setProfileEffetc(true), 10);

    // Busca os dados do usuário no Firestore
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {
        try {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            setName(userData.name || "");
            setEmail(userData.email || "");
          } else {
            console.error("Usuário não encontrado no Firestore.");
          }
        } catch (error) {
          console.error("Erro ao buscar dados do usuário:", error);
        }
      }
    };

    fetchUserData();
  }, []);

  const handleSaveChanges = async () => {
    setLoading(true);
    try {
      const user = auth.currentUser;

      if (user) {
        // Atualizar os dados no Firestore
        const userRef = doc(db, "users", user.uid);
        await updateDoc(userRef, { name, email });

        alert("Dados atualizados com sucesso!");
      }
    } catch (error) {
      console.error("Erro ao atualizar os dados:", error);
      alert("Erro ao atualizar os dados. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    setLoading(true);
    try {
      const user = auth.currentUser;

      if (user) {
        // Reautenticar o usuário
        const credential = EmailAuthProvider.credential(
          user.email,
          currentPassword
        );
        await reauthenticateWithCredential(user, credential);

        // Atualizar a senha
        await updatePassword(user, newPassword);

        alert("Senha atualizada com sucesso!");
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch (error) {
      console.error("Erro ao atualizar a senha:", error);
      alert(
        "Erro ao atualizar a senha. Verifique sua senha atual e tente novamente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span>Perfil</span>
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 transform transition-all duration-300 ${
          profileEffetc
            ? "opacity-100 -translate-y-0"
            : "opacity-0 -translate-y-8"
        }`}
      >
        <div className="relative">
          <IconSquareRoundedXFilled
            onClick={() => {
              setProfileEffetc(false);
              setTimeout(onClose, 300);
            }}
            className="dark:text-orange-500 absolute top-1 -right-10 cursor-pointer"
          />

          <Tabs defaultValue="account" className="w-[400px]">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="account" className="cursor-pointer">
                Perfil
              </TabsTrigger>
              <TabsTrigger value="password" className="cursor-pointer">
                Senha
              </TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle>Perfil</CardTitle>
                  <CardDescription>
                    Faça alterações na sua conta aqui. Clique em salvar quando
                    terminar.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2 ">
                  <div className="flex flex-col items-center gap-4">
                    <AvatarUpload />
                    <div className="w-full space-y-2 flex flex-col gap-4">
                      <div className="space-y-1">
                        <Label htmlFor="name">Nome</Label>
                        <Input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="usuario teste"
                          style={{
                            outline: "none",
                            boxShadow: "none",
                            WebkitAppearance: "none",
                          }}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="@usuario@gmail.com"
                          style={{
                            outline: "none",
                            boxShadow: "none",
                            WebkitAppearance: "none",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center">
                  <Button
                    className="cursor-pointer"
                    onClick={handleSaveChanges}
                    disabled={loading}
                  >
                    {loading ? "Salvando..." : "Salvar mudanças"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="password">
              <Card>
                <CardHeader>
                  <CardTitle>Senha</CardTitle>
                  <CardDescription>
                    Altere sua senha aqui. Após salvar, você será desconectado.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex flex-col gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="current">Senha atual</Label>
                      <Input
                        id="current"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        placeholder="******"
                        style={{
                          outline: "none",
                          boxShadow: "none",
                          WebkitAppearance: "none",
                        }}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="new">Nova senha</Label>
                      <Input
                        id="new"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="******"
                        style={{
                          outline: "none",
                          boxShadow: "none",
                          WebkitAppearance: "none",
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-center">
                  <Button
                    className="cursor-pointer"
                    onClick={handleChangePassword}
                    disabled={loading}
                  >
                    {loading ? "Salvando..." : "Salvar senha"}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
