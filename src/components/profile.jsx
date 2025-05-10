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
import { IconSquareRoundedXFilled } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { auth, db } from "@/service/firebase";
import { doc, updateDoc, getDoc, serverTimestamp } from "firebase/firestore";
import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
  updateEmail,
} from "firebase/auth";
import { useAuthUser } from "@/hooks/useAuthUser";
import { toast } from "sonner";

export function ProfileUser({ onClose }) {
  const { user, updateUser } = useAuthUser();
  const [profileEffetc, setProfileEffetc] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setTimeout(() => setProfileEffetc(true), 10);
  }, []);

  useEffect(() => {
    const loadUserData = async () => {
      if (user?.uid) {
        try {
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            setName(userData.name || "");
            setEmail(userData.email || "");
          }
        } catch (error) {
          console.error("Erro ao carregar dados do usuário:", error);
          toast.error("Erro ao carregar dados do usuário");
        }
      }
    };

    loadUserData();
  }, [user?.uid]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "O nome é obrigatório";
    }

    if (!email.trim()) {
      newErrors.email = "O email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    // Se estiver tentando mudar a senha
    if (newPassword) {
      if (!currentPassword) {
        newErrors.currentPassword = "A senha atual é obrigatória";
      }
      if (newPassword.length < 6) {
        newErrors.newPassword = "A nova senha deve ter pelo menos 6 caracteres";
      }
    }

    // Se estiver tentando mudar o email
    if (email !== user?.email && !currentPassword) {
      newErrors.currentPassword = "A senha atual é necessária para alterar o email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveChanges = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const currentUser = auth.currentUser;

      if (currentUser) {
        // Verifica se precisa de reautenticação (mudança de email ou senha)
        const needsReauth = email !== user.email || (currentPassword && newPassword);

        if (needsReauth) {
          if (!currentPassword) {
            toast.error("Senha atual é necessária para alterar email ou senha");
            setLoading(false);
            return;
          }

          const credential = EmailAuthProvider.credential(
            user.email,
            currentPassword
          );
          await reauthenticateWithCredential(currentUser, credential);

          // Se houver uma nova senha, atualizar
          if (currentPassword && newPassword) {
            await updatePassword(currentUser, newPassword);
          }

          // Se o email for diferente, atualizar
          if (email !== user.email) {
            await updateEmail(currentUser, email);
          }
        }

        // Atualizar os dados no Firestore
        const userRef = doc(db, "users", currentUser.uid);
        await updateDoc(userRef, {
          name,
          email,
          updatedAt: serverTimestamp()
        });

        // Atualizar o estado global do usuário
        const updatedUser = { ...user, name, email };
        updateUser(updatedUser);

        toast.success("Dados atualizados com sucesso!");
        setCurrentPassword("");
        setNewPassword("");
        setErrors({});
      }
    } catch (error) {
      console.error("Erro ao atualizar os dados:", error);
      if (error.code === "auth/invalid-email") {
        toast.error("Email inválido. Por favor, verifique o formato.");
      } else if (error.code === "auth/wrong-password") {
        toast.error("Senha atual incorreta.");
      } else {
        toast.error("Erro ao atualizar os dados. Verifique suas informações e tente novamente.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <span>Perfil</span>
      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 transform transition-all duration-300 ${profileEffetc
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

          <Card className="w-[400px]">
            <CardHeader>
              <CardTitle>Perfil</CardTitle>
              <CardDescription>
                Atualize seus dados pessoais e senha aqui.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  style={{
                    outline: "none",
                    boxShadow: "none",
                    WebkitAppearance: "none",
                  }}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  style={{
                    outline: "none",
                    boxShadow: "none",
                    WebkitAppearance: "none",
                  }}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>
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
                  className={errors.currentPassword ? "border-red-500" : ""}
                />
                {errors.currentPassword && (
                  <p className="text-sm text-red-500">{errors.currentPassword}</p>
                )}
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
                  className={errors.newPassword ? "border-red-500" : ""}
                />
                {errors.newPassword && (
                  <p className="text-sm text-red-500">{errors.newPassword}</p>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex justify-center gap-4">
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => {
                  setProfileEffetc(false);
                  setTimeout(onClose, 300);
                }}
                disabled={loading}
              >
                Cancelar
              </Button>
              <Button
                className="cursor-pointer"
                onClick={handleSaveChanges}
                disabled={loading}
              >
                {loading ? "Salvando..." : "Salvar alterações"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
