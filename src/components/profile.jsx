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
import { doc, updateDoc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword,
  updateEmail,
} from "firebase/auth";
import { useAuthUser } from "@/hooks/useAuthUser";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProfileUser({ onClose }) {
  const { user, updateUser } = useAuthUser();
  const [profileEffetc, setProfileEffetc] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [isNewAddress, setIsNewAddress] = useState(true);

  useEffect(() => {
    setTimeout(() => setProfileEffetc(true), 10);
  }, []);

  useEffect(() => {
    const loadUserData = async () => {
      if (user?.uid) {
        try {
          // Carregar dados do usuário
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            setName(userData.name || "");
            setEmail(userData.email || "");
          }

          // Carregar dados de endereço
          const addressRef = doc(db, "addresses", user.uid);
          const addressSnap = await getDoc(addressRef);

          if (addressSnap.exists()) {
            const addressData = addressSnap.data();
            setNeighborhood(addressData.neighborhood || "");
            setCity(addressData.city || "");
            setPhone(addressData.phone || "");
            setIsNewAddress(false);

            // Atualizar o estado global do usuário com os dados de endereço
            const updatedUser = {
              ...user,
              address: {
                neighborhood: addressData.neighborhood,
                city: addressData.city,
                phone: addressData.phone
              }
            };
            updateUser(updatedUser);
          }
        } catch (error) {
          console.error("Erro ao carregar dados do usuário:", error);
          toast.error("Erro ao carregar dados do usuário");
        }
      }
    };

    loadUserData();
  }, [user?.uid]);

  const validateProfileForm = () => {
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

  const validateAddressForm = () => {
    const newErrors = {};

    if (!neighborhood.trim()) {
      newErrors.neighborhood = "O bairro é obrigatório";
    }

    if (!city.trim()) {
      newErrors.city = "A cidade é obrigatória";
    }

    if (!phone.trim()) {
      newErrors.phone = "O número de telefone é obrigatório";
    } else if (!/^\+244 \d{3} \d{3} \d{3}$/.test(phone)) {
      newErrors.phone = "Telefone inválido. Use o formato: +244 999 999 999";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatPhone = (value) => {
    // Se o valor estiver vazio, retorna vazio
    if (!value) return "";

    // Remove todos os caracteres não numéricos
    const numbers = value.replace(/\D/g, "");

    // Se não houver números, retorna vazio
    if (!numbers) return "";

    // Limita a 9 dígitos (sem contar o +244)
    const limitedNumbers = numbers.slice(0, 9);

    // Formata o número no padrão +244 XXX XXX XXX
    if (limitedNumbers.length <= 9) {
      const formatted = limitedNumbers.replace(/(\d{3})(\d{3})(\d{3})/, "+244 $1 $2 $3");
      return formatted;
    }

    return value;
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    // Se o usuário estiver apagando, permite a deleção
    if (value.length < phone.length) {
      setPhone(value);
    } else {
      setPhone(formatPhone(value));
    }
  };

  const handleSaveProfile = async () => {
    if (!validateProfileForm()) {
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

        toast.success("Dados do perfil atualizados com sucesso!");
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

  const handleSaveAddress = async () => {
    if (!validateAddressForm()) {
      return;
    }

    setLoading(true);
    try {
      const currentUser = auth.currentUser;

      if (currentUser) {
        // Verificar se já existe um endereço
        const addressRef = doc(db, "addresses", currentUser.uid);
        const addressSnap = await getDoc(addressRef);

        if (addressSnap.exists() && isNewAddress) {
          toast.error("Você já possui um endereço cadastrado. Apenas edições são permitidas.");
          setLoading(false);
          return;
        }

        // Criar ou atualizar o documento na coleção addresses
        await setDoc(addressRef, {
          userId: currentUser.uid,
          neighborhood,
          city,
          phone,
          updatedAt: serverTimestamp()
        }, { merge: true });

        // Atualizar o estado global do usuário
        const updatedUser = {
          ...user,
          address: {
            neighborhood,
            city,
            phone
          }
        };
        updateUser(updatedUser);

        setIsNewAddress(false);
        toast.success(isNewAddress ? "Endereço cadastrado com sucesso!" : "Endereço atualizado com sucesso!");
        setErrors({});
      }
    } catch (error) {
      console.error("Erro ao atualizar os dados:", error);
      toast.error("Erro ao atualizar os dados. Verifique suas informações e tente novamente.");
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
                Atualize seus dados pessoais e endereço aqui.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="profile">Perfil</TabsTrigger>
                  <TabsTrigger value="address">Endereço</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-4">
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
                  <Button
                    className="w-full cursor-pointer"
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? "Salvando..." : "Salvar perfil"}
                  </Button>
                </TabsContent>

                <TabsContent value="address" className="space-y-4">
                  {isNewAddress ? (
                    <div className="text-sm text-gray-500 mb-4">
                      Cadastre seu endereço. Após o cadastro, você poderá apenas editar as informações.
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500 mb-4">
                      Edite seu endereço cadastrado.
                    </div>
                  )}
                  <div className="space-y-1">
                    <Label htmlFor="neighborhood">Bairro</Label>
                    <Input
                      id="neighborhood"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="Seu bairro"
                      style={{
                        outline: "none",
                        boxShadow: "none",
                        WebkitAppearance: "none",
                      }}
                      className={errors.neighborhood ? "border-red-500" : ""}
                    />
                    {errors.neighborhood && (
                      <p className="text-sm text-red-500">{errors.neighborhood}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label htmlFor="city">Cidade</Label>
                      <Input
                        id="city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Sua cidade"
                        style={{
                          outline: "none",
                          boxShadow: "none",
                          WebkitAppearance: "none",
                        }}
                        className={errors.city ? "border-red-500" : ""}
                      />
                      {errors.city && (
                        <p className="text-sm text-red-500">{errors.city}</p>
                      )}
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="phone">Telefone</Label>
                      <Input
                        id="phone"
                        value={phone}
                        onChange={handlePhoneChange}
                        placeholder="+244 999 999 999"
                        style={{
                          outline: "none",
                          boxShadow: "none",
                          WebkitAppearance: "none",
                        }}
                        className={errors.phone ? "border-red-500" : ""}
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                  <Button
                    className="w-full cursor-pointer"
                    onClick={handleSaveAddress}
                    disabled={loading}
                  >
                    {loading ? "Salvando..." : "Salvar endereço"}
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="flex justify-center">
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => {
                  setProfileEffetc(false);
                  setTimeout(onClose, 300);
                }}
                disabled={loading}
              >
                Fechar
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </>
  );
}
