"use client";

import { useState, useEffect } from "react";
import { db } from "@/service/firebase";
import { doc, getDoc, updateDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import axios from 'axios';

export default function Config() {
    const [contactData, setContactData] = useState({
        phone: "",
        email: "",
        location: "",
    });

    const [errors, setErrors] = useState({
        phone: "",
        email: "",
        location: "",
    });

    const [carouselData, setCarouselData] = useState([
        {
            title: "Experimente o som puro – seus fones de ouvido perfeitos estão esperando por você!",
            subtitle: "Oferta por tempo limitado 30% de desconto",
            button: "Compra já",
            image: "",
        },
        {
            title: "Descubra o futuro do áudio – cristalino e poderoso!",
            subtitle: "Exclusive Offer for Music Lovers",
            button: "Compra já",
            image: "",
        },
        {
            title: "Oferta exclusiva para amantes da músicaSinta a batida – mergulhe no som!",
            subtitle: "Qualidade de som de primeira qualidade garantida",
            button: "Explorar",
            image: "",
        },
    ]);
    const [loading, setLoading] = useState(false);

    const [adsData, setAdsData] = useState({
        title: "",
        subtitle: "",
        image: "",
    });

    const [hasExistingAds, setHasExistingAds] = useState(false);

    const formatPhoneNumber = (value) => {
        // Remove todos os caracteres não numéricos
        const numbers = value.replace(/\D/g, "");

        // Se não houver números, retorna vazio
        if (!numbers) return "";

        // Se o valor for menor que o anterior, provavelmente está apagando
        if (value.length < contactData.phone.length) {
            return value;
        }

        // Se começar com 244, formata com parênteses e espaços
        if (numbers.startsWith("244")) {
            const rest = numbers.slice(3);
            return `(+244) ${rest.slice(0, 3)} ${rest.slice(3, 6)} ${rest.slice(6, 9)}`;
        }

        // Se começar com 9, adiciona o +244 e formata
        if (numbers.startsWith("9")) {
            return `(+244) ${numbers.slice(0, 3)} ${numbers.slice(3, 6)} ${numbers.slice(6, 9)}`;
        }

        // Se não começar com nenhum dos dois, adiciona o +244 e formata
        return `(+244) ${numbers.slice(0, 3)} ${numbers.slice(3, 6)} ${numbers.slice(6, 9)}`;
    };

    const validateContactData = () => {
        const newErrors = {
            phone: "",
            email: "",
            location: "",
        };
        let isValid = true;

        // Validar telefone
        if (!contactData.phone) {
            newErrors.phone = "O telefone é obrigatório";
            isValid = false;
        } else if (contactData.phone.replace(/\D/g, "").length < 12) {
            newErrors.phone = "O telefone deve ter 12 dígitos";
            isValid = false;
        }

        // Validar email
        if (!contactData.email) {
            newErrors.email = "O email é obrigatório";
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(contactData.email)) {
            newErrors.email = "Email inválido";
            isValid = false;
        }

        // Validar localização
        if (!contactData.location) {
            newErrors.location = "A localização é obrigatória";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const validateCarouselData = () => {
        let isValid = true;
        const newErrors = [];

        carouselData.forEach((slide, index) => {
            const slideErrors = {};
            if (!slide.title) {
                slideErrors.title = "O título é obrigatório";
                isValid = false;
            }
            if (!slide.subtitle) {
                slideErrors.subtitle = "O subtítulo é obrigatório";
                isValid = false;
            }
            if (!slide.button) {
                slideErrors.button = "O texto do botão é obrigatório";
                isValid = false;
            }
            if (Object.keys(slideErrors).length > 0) {
                newErrors[index] = slideErrors;
            }
        });

        if (!isValid) {
            toast.error("Por favor, preencha todos os campos obrigatórios do carrossel");
        }

        return isValid;
    };

    useEffect(() => {
        loadConfigData();
        loadAdsData();
    }, []);

    const loadConfigData = async () => {
        try {
            // Carregar dados de contato
            const contactRef = doc(db, "config", "contact");
            const contactSnap = await getDoc(contactRef);
            if (contactSnap.exists()) {
                setContactData(contactSnap.data());
            } else {
                // Se não existir, criar com valores padrão
                await setDoc(contactRef, {
                    phone: "(+244) 999 999 999",
                    email: "empresa@gmail.com",
                    location: "Luanda, localização",
                    updatedAt: serverTimestamp(),
                });
                setContactData({
                    phone: "(+244) 999 999 999",
                    email: "empresa@gmail.com",
                    location: "Luanda, localização",
                });
            }

            // Carregar dados do carrossel
            const carouselRef = doc(db, "config", "carousel");
            const carouselSnap = await getDoc(carouselRef);
            if (carouselSnap.exists()) {
                setCarouselData(carouselSnap.data().slides || []);
            } else {
                // Se não existir, criar com valores padrão
                await setDoc(carouselRef, {
                    slides: carouselData,
                    updatedAt: serverTimestamp(),
                });
            }
        } catch (error) {
            console.error("Erro ao carregar configurações:", error);
            toast.error("Erro ao carregar configurações");
        }
    };

    const loadAdsData = async () => {
        try {
            const adsRef = doc(db, "config", "ads");
            const adsSnap = await getDoc(adsRef);
            if (adsSnap.exists()) {
                setAdsData(adsSnap.data());
            }
        } catch (error) {
            console.error("Erro ao carregar dados do anúncio:", error);
            toast.error("Erro ao carregar dados do anúncio");
        }
    };

    const handleContactSave = async () => {
        if (!validateContactData()) {
            toast.error("Por favor, corrija os erros antes de salvar");
            return;
        }

        setLoading(true);
        try {
            const contactRef = doc(db, "config", "contact");
            await setDoc(contactRef, {
                ...contactData,
                updatedAt: serverTimestamp(),
            });

            // Limpar erros antes de mostrar o toast de sucesso
            setErrors({
                phone: "",
                email: "",
                location: "",
            });

            // Mostrar toast de sucesso
            toast.success("Dados salvos com sucesso!", {
                description: "Suas informações de contato foram atualizadas.",
                duration: 3000,
            });

        } catch (error) {
            console.error("Erro ao atualizar contatos:", error);
            toast.error("Erro ao atualizar dados de contato", {
                description: "Não foi possível salvar suas informações. Tente novamente.",
                duration: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCarouselSave = async () => {
        if (!validateCarouselData()) {
            return;
        }

        setLoading(true);
        try {
            const carouselRef = doc(db, "config", "carousel");
            await setDoc(carouselRef, {
                slides: carouselData,
                updatedAt: serverTimestamp(),
            });
            toast.success("Carrossel atualizado com sucesso!", {
                description: "As configurações do carrossel foram salvas corretamente.",
                duration: 3000,
            });
        } catch (error) {
            console.error("Erro ao atualizar carrossel:", error);
            toast.error("Erro ao atualizar carrossel", {
                description: "Não foi possível salvar as configurações. Tente novamente.",
                duration: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    const handleCarouselChange = (index, field, value) => {
        const newCarouselData = [...carouselData];
        newCarouselData[index] = {
            ...newCarouselData[index],
            [field]: value,
        };
        setCarouselData(newCarouselData);
    };

    const handleImageUpload = async (file, index) => {
        if (!file) return;

        try {
            setLoading(true);
            toast.loading("Enviando imagem...", { id: "upload" });

            const formData = new FormData();
            formData.append('file', file);

            const response = await axios.post('/api/upload?type=carousel', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.fileName) {
                const newCarouselData = [...carouselData];
                newCarouselData[index] = {
                    ...newCarouselData[index],
                    image: response.data.fileName,
                };
                setCarouselData(newCarouselData);
                toast.success("Imagem enviada com sucesso!", { id: "upload" });
            } else {
                throw new Error('Nome do arquivo não recebido');
            }
        } catch (error) {
            console.error("Erro ao fazer upload da imagem:", error);
            toast.error("Erro ao fazer upload da imagem", { id: "upload" });
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveImage = async (index) => {
        try {
            setLoading(true);
            const newCarouselData = [...carouselData];
            newCarouselData[index] = {
                ...newCarouselData[index],
                image: "",
            };
            setCarouselData(newCarouselData);

            // Atualizar no banco de dados
            const carouselRef = doc(db, "config", "carousel");
            await setDoc(carouselRef, {
                slides: newCarouselData,
                updatedAt: serverTimestamp(),
            });

            toast.success("Imagem removida com sucesso!");
        } catch (error) {
            console.error("Erro ao remover imagem:", error);
            toast.error("Erro ao remover imagem");
            // Reverter a mudança no estado se houver erro
            setCarouselData(carouselData);
        } finally {
            setLoading(false);
        }
    };

    const handleAdsImageUpload = async (file) => {
        if (!file) return;

        try {
            setLoading(true);
            toast.loading("Enviando imagem...", { id: "ads-upload" });

            const formData = new FormData();
            formData.append('file', file);

            const response = await axios.post('/api/upload?type=ads', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.fileName) {
                setAdsData({
                    ...adsData,
                    image: response.data.fileName,
                });
                toast.success("Imagem enviada com sucesso!", { id: "ads-upload" });
            } else {
                throw new Error('Nome do arquivo não recebido');
            }
        } catch (error) {
            console.error("Erro ao fazer upload da imagem:", error);
            toast.error("Erro ao fazer upload da imagem", { id: "ads-upload" });
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveAdsImage = async () => {
        try {
            setLoading(true);
            setAdsData({
                ...adsData,
                image: "",
            });
            toast.success("Imagem removida com sucesso!");
        } catch (error) {
            console.error("Erro ao remover imagem:", error);
            toast.error("Erro ao remover imagem");
            setAdsData(adsData);
        } finally {
            setLoading(false);
        }
    };

    const handleAdsSave = async () => {
        setLoading(true);
        try {
            const adsRef = doc(db, "config", "ads");
            await setDoc(adsRef, {
                ...adsData,
                updatedAt: serverTimestamp(),
            });

            toast.success("Dados atualizados com sucesso!", {
                description: "As configurações do anúncio foram salvas corretamente.",
                duration: 3000,
            });
        } catch (error) {
            console.error("Erro ao atualizar anúncio:", error);
            toast.error("Erro ao atualizar dados de anúncio", {
                description: "Não foi possível salvar as configurações. Tente novamente.",
                duration: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Configurações</h1>

            <Tabs defaultValue="contact" className="w-full">
                <TabsList className="mb-4">
                    <TabsTrigger value="contact">Contatos</TabsTrigger>
                    <TabsTrigger value="carousel">Carrossel</TabsTrigger>
                    <TabsTrigger value="ads">Anúncios</TabsTrigger>
                </TabsList>

                <TabsContent value="contact">
                    <Card>
                        <CardHeader>
                            <CardTitle>Dados de Contato</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Telefone</Label>
                                <Input
                                    id="phone"
                                    value={contactData.phone}
                                    onChange={(e) =>
                                        setContactData({
                                            ...contactData,
                                            phone: formatPhoneNumber(e.target.value)
                                        })
                                    }
                                    placeholder="(+244) 999 999 999"
                                    className={errors.phone ? "border-red-500" : ""}
                                />
                                {errors.phone && (
                                    <p className="text-sm text-red-500">{errors.phone}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    value={contactData.email}
                                    onChange={(e) =>
                                        setContactData({ ...contactData, email: e.target.value })
                                    }
                                    placeholder="empresa@gmail.com"
                                    className={errors.email ? "border-red-500" : ""}
                                />
                                {errors.email && (
                                    <p className="text-sm text-red-500">{errors.email}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="location">Localização</Label>
                                <Input
                                    id="location"
                                    value={contactData.location}
                                    onChange={(e) =>
                                        setContactData({ ...contactData, location: e.target.value })
                                    }
                                    placeholder="Luanda, localização"
                                    className={errors.location ? "border-red-500" : ""}
                                />
                                {errors.location && (
                                    <p className="text-sm text-red-500">{errors.location}</p>
                                )}
                            </div>

                            <Button
                                onClick={handleContactSave}
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Salvando..." : "Salvar Contatos"}
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="carousel">
                    <Card>
                        <CardHeader>
                            <CardTitle>Configuração do Carrossel</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {carouselData.map((slide, index) => (
                                <div key={index} className="space-y-4 p-4 border rounded-lg">
                                    <h3 className="font-medium">Slide {index + 1}</h3>

                                    <div className="space-y-2">
                                        <Label htmlFor={`title-${index}`}>Título</Label>
                                        <Input
                                            id={`title-${index}`}
                                            value={slide.title}
                                            onChange={(e) =>
                                                handleCarouselChange(index, "title", e.target.value)
                                            }
                                            placeholder="Digite o título do slide"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor={`subtitle-${index}`}>Subtítulo</Label>
                                        <Input
                                            id={`subtitle-${index}`}
                                            value={slide.subtitle}
                                            onChange={(e) =>
                                                handleCarouselChange(index, "subtitle", e.target.value)
                                            }
                                            placeholder="Digite o subtítulo do slide"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor={`button-${index}`}>Texto do Botão</Label>
                                        <Input
                                            id={`button-${index}`}
                                            value={slide.button}
                                            onChange={(e) =>
                                                handleCarouselChange(index, "button", e.target.value)
                                            }
                                            placeholder="Digite o texto do botão"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor={`image-${index}`}>Imagem do Slide (opcional)</Label>
                                        <div className="flex flex-col gap-4">
                                            {slide.image && (
                                                <div className="relative w-full h-48">
                                                    <Image
                                                        src={`/carousel/${slide.image}`}
                                                        alt={`Slide ${index + 1}`}
                                                        fill
                                                        className="object-cover rounded-lg"
                                                    />
                                                    <Button
                                                        variant="destructive"
                                                        size="sm"
                                                        className="absolute top-2 right-2"
                                                        onClick={() => handleRemoveImage(index)}
                                                        disabled={loading}
                                                    >
                                                        {loading ? "Removendo..." : "Remover"}
                                                    </Button>
                                                </div>
                                            )}
                                            <div className="flex items-center gap-2">
                                                <Input
                                                    id={`image-${index}`}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        if (e.target.files?.[0]) {
                                                            handleImageUpload(e.target.files[0], index);
                                                        }
                                                        // Resetar o input após o upload
                                                        e.target.value = "";
                                                    }}
                                                    className="cursor-pointer"
                                                />
                                                {loading && <span className="text-sm text-muted-foreground">Enviando...</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <Button
                                onClick={handleCarouselSave}
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Salvando..." : "Salvar Carrossel"}
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="ads">
                    <Card>
                        <CardHeader>
                            <CardTitle>Editar Anúncio</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="ads-title">Título</Label>
                                <Input
                                    id="ads-title"
                                    value={adsData.title}
                                    onChange={(e) =>
                                        setAdsData({ ...adsData, title: e.target.value })
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="ads-subtitle">Subtítulo</Label>
                                <Input
                                    id="ads-subtitle"
                                    value={adsData.subtitle}
                                    onChange={(e) =>
                                        setAdsData({ ...adsData, subtitle: e.target.value })
                                    }
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Imagem do Anúncio</Label>
                                <div className="flex flex-col gap-4">
                                    {adsData.image && (
                                        <div className="relative w-full h-48">
                                            <Image
                                                src={`/ads/${adsData.image}`}
                                                alt="Anúncio"
                                                fill
                                                className="object-cover rounded-lg"
                                            />
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                className="absolute top-2 right-2"
                                                onClick={handleRemoveAdsImage}
                                                disabled={loading}
                                            >
                                                {loading ? "Removendo..." : "Remover"}
                                            </Button>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <Input
                                            id="ads-image"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files?.[0]) {
                                                    handleAdsImageUpload(e.target.files[0]);
                                                }
                                                // Resetar o input após o upload
                                                e.target.value = "";
                                            }}
                                            className="cursor-pointer"
                                        />
                                        {loading && <span className="text-sm text-muted-foreground">Enviando...</span>}
                                    </div>
                                </div>
                            </div>

                            <Button
                                onClick={handleAdsSave}
                                disabled={loading}
                                className="w-full"
                            >
                                {loading ? "Salvando..." : "Atualizar Anúncio"}
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}

