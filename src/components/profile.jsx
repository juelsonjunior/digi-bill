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

export function ProfileUser({ state, onClose }) {
  const [profileEffetc, setProfileEffetc] = useState(false);

  useEffect(() => {
    setTimeout(() => setProfileEffetc(true), 10);
  }, []);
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
              <TabsTrigger value="account" className="cursor-pointer">Perfil</TabsTrigger>
              <TabsTrigger value="password" className="cursor-pointer">Senha</TabsTrigger>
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
                  <Button className="cursor-pointer">Salvar mudanças</Button>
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
                  <Button className="cursor-pointer">Salvar senha</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}
