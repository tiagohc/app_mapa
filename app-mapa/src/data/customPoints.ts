import { LocationFeature } from "@/lib/mapbox/utils";

export const customPoints: LocationFeature[] = [
  { 
    type: "Feature", 
    geometry: { type: "Point", coordinates: [ -9.218489, 39.435686 ] }, 
    properties: { 
      mapbox_id: "1", 
      name: "Ferro na berma da Rua", 
      place_formatted: "Rua do Emigrante N12, 2500-478 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {}, 
      coordinates: { latitude: 39.435686, longitude: -9.218489 }, 
      imageUrl: "/images/1.jpeg", 
      description: "Ferro exposto na berma da rua, representando risco para veículos e pedestres.",
      severityType: 1,
      createdAt: "2025-11-13",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates:[ -9.216875, 39.435652 ] },
    properties: {
      mapbox_id: "2",
      name: "Buraco na Rua com gravilha solta",
      place_formatted: "Rua do Emigrante 4, 2500-478 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435652, longitude: -9.216875 },
      imageUrl: "/images/2.jpeg",
      description: "Perigo de derrapagem e de arremesso de pedras devido à gravilha solta na via. Perigo para veículos e pedestres.",
      severityType: 2,
      createdAt: "2025-11-13",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [ -9.216605, 39.435714] },
    properties: {
      mapbox_id: "3",
      name: "Buraco na Rua com gravilha solta",
      place_formatted: "Rua do Emigrante 2, 2500-478 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435714, longitude: -9.216605 },
      imageUrl: "/images/3.jpeg",
      description: "Perigo de derrapagem e de arremesso de pedras devido à gravilha solta na via. Perigo para veículos e pedestres.",
      severityType: 2,
      createdAt: "2025-11-13",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [-9.216126, 39.435618] },
    properties: {
      mapbox_id: "4",
      name: "Buraco na Rua com gravilha solta",
      place_formatted: "Rua do Emigrante 1, 2500-478 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435618, longitude: -9.216126 },
      imageUrl: "/images/4.jpeg",
      description: "Buraco na Rua com gravilha solta, representando risco para veículos e pedestres.",
      severityType: 2,
      createdAt: "2025-11-13",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [-9.215902,39.435851] },
    properties: {
      mapbox_id: "5",
      name: "Passeio danificado com buraco, gravilha e areia solta.",
      place_formatted: "Rua Francisco Almeida Grandela 75, 2500-487 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435851, longitude:-9.215902 },
      imageUrl: "/images/5.jpeg",
      description: "Passeio danificado, representando risco para peões, especialmente crianças e idosos.",
      severityType: 1,
      createdAt: "2025-01-01",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [ -9.217575, 39.435341] },
    properties: {
      mapbox_id: "6",
      name: "Buraco na Rua com gravilha solta",
      place_formatted: "Rua da Igreja 10a, 2500-470 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435341, longitude: -9.217575 },
      imageUrl: "/images/6.jpeg",
      description: "Buraco na Rua com gravilha solta, representando risco para veículos e pedestres.",
      severityType: 2,
      createdAt: "2025-11-13",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [-9.217335,  39.435371 ] },
    properties: {
      mapbox_id: "7",
      name: "Tampa de escoamento solta",
      place_formatted: "Rua da Igreja 10a, 2500-470 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435371, longitude: -9.217335 },
      imageUrl: "/images/7.jpeg",
      description: "Perto da igreja, na parte de trás onde a maioria de pessoas estaciona para ir á missa, as tampas de escoamento de água estão partidas ou deslocadas, perigo para peões especialmente idosos, e para os pneus dos carros",
      severityType: 3,
      createdAt: "2025-01-01",
      resolved: false,
      resolvedAt: ""
    }
  },
  {
    type: "Feature",
    geometry: { type: "Point", coordinates: [  -9.217479, 39.435310 ] },
    properties: {
      mapbox_id: "8",
      name: "Tampa de escoamento solta",
      place_formatted: "Rua da Igreja 10a, 2500-470 Foz do Arelho, Leiria, Portugal",
      feature_type: "custom",
      context: {},
      coordinates: { latitude: 39.435310, longitude: 	 -9.217479 },
      imageUrl: "/images/8.jpeg",
      description: "Perto da igreja, na parte de trás onde a maioria de pessoas estaciona para ir á missa, as tampas de escoamento de água estão partidas ou deslocadas, perigo para peões especialmente idosos, e para os pneus dos carros",
      severityType: 3,
      createdAt: "2025-01-01",
      resolved: false,
      resolvedAt: ""
    }
  },

];
