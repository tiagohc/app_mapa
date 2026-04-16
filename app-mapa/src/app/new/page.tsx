"use client";

import { ArrowLeft, MapPin, Loader2, Upload, X, Image as ImageIcon, Map } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Link from "next/link";
import { useState, FormEvent, useCallback, useRef, useEffect } from "react";
import { severityConfig } from "@/types/severity";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

export default function NewPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isMapDialogOpen, setIsMapDialogOpen] = useState(false);
  const [isMapLoading, setIsMapLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markerRef = useRef<mapboxgl.Marker | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    description: "",
    address: "",
    latitude: "",
    longitude: "",
    severity: "2" as "1" | "2" | "3",
    image: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("A imagem deve ter no máximo 10MB");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          // Criar canvas para comprimir
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Redimensionar se for muito grande (max 800px na maior dimensão)
          const maxDimension = 800;
          if (width > height && width > maxDimension) {
            height = (height * maxDimension) / width;
            width = maxDimension;
          } else if (height > maxDimension) {
            width = (width * maxDimension) / height;
            height = maxDimension;
          }
          
          canvas.width = width;
          canvas.height = height;
          
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Converter para base64 com qualidade reduzida
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
          
          console.log('📊 Tamanho original:', file.size, 'bytes');
          console.log('📊 Tamanho comprimido:', compressedBase64.length, 'caracteres');
          
          setImagePreview(compressedBase64);
          setFormData(prev => ({ ...prev, image: compressedBase64 }));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview("");
    setFormData(prev => ({ ...prev, image: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Inicializar mapa quando o dialog abrir
  useEffect(() => {
    if (!isMapDialogOpen) {
      return;
    }

    console.log('🗺️ Dialog aberto, aguardando container...');
    setIsMapLoading(true);

    // Delay maior para garantir que a animação do Dialog terminou
    const timeoutId = setTimeout(() => {
      if (!mapContainerRef.current) {
        console.log('❌ Container do mapa não encontrado após timeout');
        setIsMapLoading(false);
        return;
      }

      console.log('✅ Container encontrado, inicializando mapa...');

      try {
        const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        if (!token) {
          console.error('❌ Token do Mapbox não encontrado!');
          alert('Erro: Token do Mapbox não configurado. Verifique o arquivo .env.local');
          setIsMapLoading(false);
          return;
        }

        mapboxgl.accessToken = token;
        console.log('🔑 Token configurado:', token.substring(0, 10) + '...');

        // Criar mapa
        const map = new mapboxgl.Map({
          container: mapContainerRef.current,
          style: 'mapbox://styles/mapbox/streets-v12',
          center: [-9.219493, 39.433023],
          zoom: 15,
        });

        console.log('✅ Instância do mapa criada');
        mapRef.current = map;

        map.on('load', () => {
          console.log('✅ Mapa carregado com sucesso!');
          setIsMapLoading(false);
          
          // Redimensionar o mapa após carregar
          setTimeout(() => {
            map.resize();
            console.log('✅ Mapa redimensionado');
          }, 100);

          // Adicionar marcador inicial após o mapa carregar
          const marker = new mapboxgl.Marker({
            draggable: true,
            color: '#EF4444',
          })
            .setLngLat([-9.219493, 39.433023])
            .addTo(map);

          console.log('✅ Marcador adicionado');
          markerRef.current = marker;

          // Atualizar coordenadas quando arrastar o marcador
          marker.on('dragend', () => {
            const lngLat = marker.getLngLat();
            setFormData(prev => ({
              ...prev,
              latitude: lngLat.lat.toFixed(6),
              longitude: lngLat.lng.toFixed(6),
            }));
            // Buscar endereço para a nova posição
            fetchAddressFromCoordinates(lngLat.lng, lngLat.lat);
          });

          // Mover marcador ao clicar no mapa
          map.on('click', (e) => {
            marker.setLngLat(e.lngLat);
            setFormData(prev => ({
              ...prev,
              latitude: e.lngLat.lat.toFixed(6),
              longitude: e.lngLat.lng.toFixed(6),
            }));
            // Buscar endereço para a nova posição
            fetchAddressFromCoordinates(e.lngLat.lng, e.lngLat.lat);
          });
        });

        map.on('error', (e) => {
          console.error('❌ Erro no mapa:', e);
          setIsMapLoading(false);
        });

      } catch (error) {
        console.error('❌ Erro ao criar mapa:', error);
        setIsMapLoading(false);
      }
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (mapRef.current) {
        console.log('🧹 Limpando mapa');
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, [isMapDialogOpen]);

  const handleGetLocation = useCallback(() => {
    console.log('🔍 Tentando obter localização...');
    
    if (!navigator.geolocation) {
      alert("Geolocalização não é suportada pelo seu navegador.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = String(position.coords.latitude.toFixed(6));
        const lng = String(position.coords.longitude.toFixed(6));
        
        console.log('📍 Localização obtida:', {
          latitude: lat,
          longitude: lng,
          accuracy: position.coords.accuracy
        });
        
        setFormData((prev) => ({
          ...prev,
          latitude: lat,
          longitude: lng,
        }));
        
        // Buscar endereço usando geocoding reverso
        fetchAddressFromCoordinates(Number(lng), Number(lat));
        
        console.log('✅ Campos atualizados');
      },
      (error) => {
        console.error('❌ Erro completo:', error);
        
        let errorMsg = "Erro ao obter localização: ";
        switch(error.code) {
          case 1: // PERMISSION_DENIED
            errorMsg += "Permissão negada. Por favor, autorize o acesso à localização.";
            break;
          case 2: // POSITION_UNAVAILABLE
            errorMsg += "Localização indisponível.";
            break;
          case 3: // TIMEOUT
            errorMsg += "Tempo esgotado.";
            break;
          default:
            errorMsg += error.message;
        }
        alert(errorMsg);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  }, []);

  // Função para buscar endereço a partir de coordenadas (Geocoding Reverso)
  const fetchAddressFromCoordinates = async (lng: number, lat: number) => {
    try {
      const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
      if (!token) {
        console.error('❌ Token do Mapbox não encontrado');
        return;
      }

      console.log('🔍 Buscando endereço para:', { lng, lat });

      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${token}&language=pt`
      );

      if (!response.ok) {
        throw new Error('Erro ao buscar endereço');
      }

      const data = await response.json();

      if (data.features && data.features.length > 0) {
        // Pegar o endereço mais específico (normalmente o primeiro resultado)
        const address = data.features[0].place_name;
        
        setFormData((prev) => ({
          ...prev,
          address: address,
        }));

        console.log('✅ Endereço encontrado:', address);
      } else {
        console.log('⚠️ Nenhum endereço encontrado para estas coordenadas');
      }
    } catch (error) {
      console.error('❌ Erro ao buscar endereço:', error);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const timestamp = new Date().toLocaleString('pt-PT', {
        dateStyle: 'short',
        timeStyle: 'medium'
      });

      const payload = {
        from_name: formData.name,
        from_email: formData.email,
        problem_title: formData.title,
        problem_description: formData.description,
        problem_address: formData.address,
        problem_latitude: formData.latitude,
        problem_longitude: formData.longitude,
        problem_severity: severityConfig[formData.severity as "1" | "2" | "3"].label,
        problem_severity_color: severityConfig[formData.severity as "1" | "2" | "3"].color,
        problem_image: formData.image || "Nenhuma imagem anexada",
        submission_date: timestamp,
      };

      const response = await fetch("/api/report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || `Erro ao enviar relatório: ${response.status}`);
      }

      console.log("Relatório enviado para processamento:", payload);

      setSubmitStatus("success");
      setImagePreview("");
      setFormData({
        name: "",
        email: "",
        title: "",
        description: "",
        address: "",
        latitude: "",
        longitude: "",
        severity: "2",
        image: "",
      });
    } catch (error) {
      console.error("Erro ao processar relatório:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Reportar</h1>
        <Link href="/" className="mb-0">
          <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })}>
            <ArrowLeft className="h-4 w-4 mr-1.5" />Voltar
          </button>
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Nome *
            </label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Nome completo"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              placeholder="email@email.com"
            />
          </div>
        </section>

        <Separator />

        <section className="space-y-4">
          
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Nome do Problema *
            </label>
            <Input
              id="title"
              name="title"
              type="text"
              required
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Ex: Buraco na calçada"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium mb-2">
              Descrição *
            </label>
            <textarea
              id="description"
              name="description"
              required
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Descreva o problema em detalhes..."
              className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div>
            <label htmlFor="severity" className="block text-sm font-medium mb-2">
              Gravidade *
            </label>
            <select
              id="severity"
              name="severity"
              required
              value={formData.severity}
              onChange={handleInputChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="1">🟨 Grave</option>
              <option value="2">🟧 Muito Grave</option>
              <option value="3">🟥 Perigoso</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Foto (opcional)
            </label>
            
            {!imagePreview ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-primary hover:bg-accent/50 transition-all"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Upload className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Clique para enviar uma foto</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG até 1MB</p>
                  </div>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative border-2 border-gray-200 rounded-lg overflow-hidden">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 rounded-full shadow-lg"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="destructive"
                    className="h-8 w-8 rounded-full shadow-lg"
                    onClick={handleRemoveImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            )}
          </div>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Localização</h2>
          
          <div>
            <label htmlFor="address" className="block text-sm font-medium mb-2">
              Endereço *
            </label>
            <Input
              id="address"
              name="address"
              type="text"
              required
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Rua, número, bairro..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="latitude" className="block text-sm font-medium mb-2">
                Latitude *
              </label>
              <Input
                id="latitude"
                name="latitude"
                type="text"
                required
                minLength={8}
                value={formData.latitude}
                onChange={handleInputChange}
                placeholder="00.000000"
              />
            </div>
            <div>
              <label htmlFor="longitude" className="block text-sm font-medium mb-2">
                Longitude *
              </label>
              <Input
                id="longitude"
                name="longitude"
                type="text"
                required
                minLength={8}
                value={formData.longitude}
                onChange={handleInputChange}
                placeholder="00.000000"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleGetLocation}
              className="w-full"
            >
              <MapPin className="h-4 w-4 mr-2" />
              Minha Localização
            </Button>

            <Dialog open={isMapDialogOpen} onOpenChange={setIsMapDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                >
                  <Map className="h-4 w-4 mr-2" />
                  Escolher no Mapa
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl w-[90vw]">
                <DialogHeader>
                  <DialogTitle>Escolher Localização no Mapa</DialogTitle>
                  <DialogDescription>
                    Clique no mapa ou arraste o marcador para selecionar a localização exata
                  </DialogDescription>
                </DialogHeader>
                
                {isMapLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10 rounded-lg">
                    <div className="text-center space-y-2">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      <p className="text-sm text-muted-foreground">Carregando mapa...</p>
                    </div>
                  </div>
                )}
                
                <div 
                  ref={mapContainerRef} 
                  className="w-full h-[500px] rounded-lg border relative"
                  style={{ minHeight: '500px' }}
                />
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm text-muted-foreground">
                    {formData.latitude && formData.longitude 
                      ? `📍 ${formData.latitude}, ${formData.longitude}` 
                      : '📍 Clique no mapa para selecionar'}
                  </span>
                  <Button 
                    onClick={() => setIsMapDialogOpen(false)}
                    size="sm"
                  >
                    Confirmar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </section>

        <Separator />

        {/* Status de envio */}
        {submitStatus === "success" && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md">
            ✅ Relatório enviado com sucesso! Obrigado pela sua contribuição.
          </div>
        )}

        {submitStatus === "error" && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md">
            ❌ Erro ao enviar relatório. Verifique sua conexão e tente novamente.
          </div>
        )}

        {/* Botão de Submit */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full"
          size="lg"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Enviando...
            </>
          ) : (
            "Enviar Relatório"
          )}
        </Button>
      </form>
    </div>
  );
}
