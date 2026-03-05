const empresas = {
    "empresas": [
        {
            "id": 1,
            "nombre": "TechCorp Solutions",
            "fundacion": 2015,
            "sede": {
                "pais": "Argentina",
                "ciudad": "Buenos Aires",
                "direccion": {
                    "calle": "Av. Corrientes",
                    "numero": 1234,
                    "piso": 8,
                    "departamento": {
                        "letra": "B",
                        "ambientes": 5,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 12,
                                "guardias": 3,
                                "sistemaAlarma": {
                                    "marca": "SecureMax",
                                    "modelo": "PRO-500",
                                    "sensores": {
                                        "movimiento": 8,
                                        "puertas": 4,
                                        "ventanas": 6,
                                        "configuracion": {
                                            "zonas": ["entrada", "oficinas", "servidor", "almacen"],
                                            "horarios": {
                                                "activacion": "22:00",
                                                "desactivacion": "07:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Desarrollo",
                    "empleados": 45,
                    "equipos": {
                        "frontend": {
                            "lider": "María González",
                            "miembros": 12,
                            "tecnologias": ["React", "Vue", "Angular"],
                            "proyectos": {
                                "activos": 3,
                                "completados": 15,
                                "proyectoEstrella": {
                                    "nombre": "Dashboard Analytics",
                                    "cliente": {
                                        "empresa": "DataFlow Inc",
                                        "sector": "Finanzas",
                                        "contacto": {
                                            "nombre": "Carlos Rodríguez",
                                            "email": "carlos@dataflow.com",
                                            "telefono": {
                                                "pais": "+54",
                                                "area": "11",
                                                "numero": "4567-8900",
                                                "extension": {
                                                    "numero": 205,
                                                    "horario": "9-18hs"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        "backend": {
                            "lider": "Juan Pérez",
                            "miembros": 18,
                            "tecnologias": ["Node.js", "Python", "Go"],
                            "infraestructura": {
                                "servidores": {
                                    "produccion": 8,
                                    "desarrollo": 4,
                                    "base_datos": {
                                        "tipo": "PostgreSQL",
                                        "version": "15.2",
                                        "clusters": {
                                            "principal": {
                                                "nodos": 3,
                                                "capacidad": "2TB",
                                                "backups": {
                                                    "frecuencia": "diaria",
                                                    "retencion": "30 días",
                                                    "ubicacion": {
                                                        "primaria": "AWS S3",
                                                        "secundaria": "Azure Blob",
                                                        "terciaria": {
                                                            "proveedor": "Google Cloud Storage",
                                                            "region": "southamerica-east1",
                                                            "encriptacion": true
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 1250000,
                "gastos": 850000
            }
        },
        {
            "id": 2,
            "nombre": "GlobalFood Distribution",
            "fundacion": 2010,
            "sede": {
                "pais": "México",
                "ciudad": "Guadalajara",
                "direccion": {
                    "calle": "Av. López Mateos",
                    "numero": 2890,
                    "piso": 3,
                    "departamento": {
                        "letra": "A",
                        "ambientes": 8,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 18,
                                "guardias": 5,
                                "sistemaAlarma": {
                                    "marca": "SafeGuard Pro",
                                    "modelo": "SG-800",
                                    "sensores": {
                                        "movimiento": 12,
                                        "puertas": 6,
                                        "ventanas": 10,
                                        "configuracion": {
                                            "zonas": ["almacen", "camaras_frio", "oficinas", "carga"],
                                            "horarios": {
                                                "activacion": "20:00",
                                                "desactivacion": "06:00",
                                                "modoVacaciones": true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Logística",
                    "empleados": 120,
                    "flota": {
                        "camiones": {
                            "refrigerados": 45,
                            "secos": 30,
                            "mantenimiento": {
                                "programado": {
                                    "frecuencia": "mensual",
                                    "taller": {
                                        "nombre": "AutoService MX",
                                        "ubicacion": {
                                            "ciudad": "Guadalajara",
                                            "direccion": {
                                                "calle": "Industrial 456",
                                                "servicios": {
                                                    "mecanica": true,
                                                    "electricidad": true,
                                                    "diagnostico": {
                                                        "equipos": ["scanner OBD2", "elevadores", "prensa hidraulica"],
                                                        "tecnicos": {
                                                            "cantidad": 8,
                                                            "certificaciones": ["ASE", "Volvo", "Mercedes"]
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 8500000,
                "gastos": 6200000
            }
        },
        {
            "id": 3,
            "nombre": "EduTech Learning",
            "fundacion": 2018,
            "sede": {
                "pais": "Colombia",
                "ciudad": "Bogotá",
                "direccion": {
                    "calle": "Carrera 7",
                    "numero": 71,
                    "piso": 12,
                    "departamento": {
                        "letra": "C",
                        "ambientes": 6,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 10,
                                "guardias": 2,
                                "sistemaAlarma": {
                                    "marca": "AlarmTech",
                                    "modelo": "AT-300",
                                    "sensores": {
                                        "movimiento": 6,
                                        "puertas": 3,
                                        "ventanas": 8,
                                        "configuracion": {
                                            "zonas": ["recepcion", "aulas", "servidores"],
                                            "horarios": {
                                                "activacion": "23:00",
                                                "desactivacion": "07:30",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Contenido Educativo",
                    "empleados": 35,
                    "plataforma": {
                        "nombre": "LearnNow",
                        "usuarios": {
                            "activos": 250000,
                            "premium": 75000,
                            "cursos": {
                                "disponibles": 450,
                                "categorias": {
                                    "programacion": {
                                        "cursos": 120,
                                        "instructores": {
                                            "cantidad": 18,
                                            "destacados": {
                                                "nombre": "Ana Martínez",
                                                "especializacion": {
                                                    "principal": "JavaScript",
                                                    "secundarias": ["React", "Node.js"],
                                                    "experiencia": {
                                                        "años": 12,
                                                        "empresas": ["Google", "Amazon", "Microsoft"],
                                                        "proyectos": {
                                                            "codigo_abierto": 8,
                                                            "destacado": {
                                                                "nombre": "ReactFlow",
                                                                "estrellas": 15000
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 3200000,
                "gastos": 2100000
            }
        },
        {
            "id": 4,
            "nombre": "MediCare Plus",
            "fundacion": 2012,
            "sede": {
                "pais": "Chile",
                "ciudad": "Santiago",
                "direccion": {
                    "calle": "Av. Providencia",
                    "numero": 1850,
                    "piso": 5,
                    "departamento": {
                        "letra": "D",
                        "ambientes": 10,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 20,
                                "guardias": 4,
                                "sistemaAlarma": {
                                    "marca": "MedSecure",
                                    "modelo": "MS-600",
                                    "sensores": {
                                        "movimiento": 15,
                                        "puertas": 8,
                                        "ventanas": 12,
                                        "configuracion": {
                                            "zonas": ["recepcion", "consultorios", "farmacia", "archivo"],
                                            "horarios": {
                                                "activacion": "21:00",
                                                "desactivacion": "06:30",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Atención Médica",
                    "empleados": 85,
                    "especialidades": {
                        "cardiologia": {
                            "doctores": 8,
                            "equipamiento": {
                                "electrocardiografo": 4,
                                "holter": 6,
                                "ecocardiografo": {
                                    "marca": "Philips",
                                    "modelo": "EPIQ CVx",
                                    "caracteristicas": {
                                        "resolucion": "4K",
                                        "transductores": 5,
                                        "software": {
                                            "version": "8.2.1",
                                            "actualizaciones": {
                                                "frecuencia": "trimestral",
                                                "proveedor": {
                                                    "nombre": "Philips Healthcare",
                                                    "soporte": "24/7"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 6800000,
                "gastos": 4900000
            }
        },
        {
            "id": 5,
            "nombre": "GreenEnergy Solutions",
            "fundacion": 2016,
            "sede": {
                "pais": "España",
                "ciudad": "Madrid",
                "direccion": {
                    "calle": "Paseo de la Castellana",
                    "numero": 180,
                    "piso": 15,
                    "departamento": {
                        "letra": "E",
                        "ambientes": 7,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 14,
                                "guardias": 3,
                                "sistemaAlarma": {
                                    "marca": "EcoSecure",
                                    "modelo": "ES-400",
                                    "sensores": {
                                        "movimiento": 10,
                                        "puertas": 5,
                                        "ventanas": 9,
                                        "configuracion": {
                                            "zonas": ["oficinas", "laboratorio", "almacen_equipos"],
                                            "horarios": {
                                                "activacion": "22:30",
                                                "desactivacion": "07:00",
                                                "modoVacaciones": true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Energías Renovables",
                    "empleados": 52,
                    "proyectos": {
                        "solares": {
                            "cantidad": 15,
                            "capacidad_total": "250MW",
                            "ubicaciones": {
                                "andalucia": {
                                    "plantas": 6,
                                    "tecnologia": {
                                        "paneles": "monocristalino",
                                        "eficiencia": "22%",
                                        "fabricante": {
                                            "nombre": "SunPower",
                                            "pais": "USA",
                                            "garantia": {
                                                "años": 25,
                                                "cobertura": {
                                                    "potencia": "90%",
                                                    "defectos": "100%",
                                                    "seguimiento": {
                                                        "sistema": "IoT",
                                                        "frecuencia": "tiempo real"
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 12500000,
                "gastos": 8300000
            }
        },
        {
            "id": 6,
            "nombre": "CloudNet Services",
            "fundacion": 2019,
            "sede": {
                "pais": "Brasil",
                "ciudad": "São Paulo",
                "direccion": {
                    "calle": "Av. Paulista",
                    "numero": 1578,
                    "piso": 20,
                    "departamento": {
                        "letra": "F",
                        "ambientes": 12,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 25,
                                "guardias": 6,
                                "sistemaAlarma": {
                                    "marca": "CloudGuard",
                                    "modelo": "CG-900",
                                    "sensores": {
                                        "movimiento": 18,
                                        "puertas": 10,
                                        "ventanas": 14,
                                        "configuracion": {
                                            "zonas": ["datacenter", "oficinas", "sala_reuniones", "noc"],
                                            "horarios": {
                                                "activacion": "00:00",
                                                "desactivacion": "00:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Infraestructura Cloud",
                    "empleados": 95,
                    "servicios": {
                        "hosting": {
                            "clientes": 1200,
                            "servidores": {
                                "fisicos": 150,
                                "virtuales": 3500,
                                "datacenter": {
                                    "ubicacion": "São Paulo",
                                    "tier": 3,
                                    "certificaciones": {
                                        "iso27001": true,
                                        "pci_dss": true,
                                        "seguridad": {
                                            "fisica": {
                                                "biometria": true,
                                                "vigilancia": "24/7",
                                                "sistemas": {
                                                    "reconocimiento_facial": true,
                                                    "control_acceso": {
                                                        "niveles": 5,
                                                        "proveedor": "SecureAccess Pro"
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 9500000,
                "gastos": 6800000
            }
        },
        {
            "id": 7,
            "nombre": "Fashion Retail Group",
            "fundacion": 2008,
            "sede": {
                "pais": "Italia",
                "ciudad": "Milán",
                "direccion": {
                    "calle": "Via Montenapoleone",
                    "numero": 8,
                    "piso": 2,
                    "departamento": {
                        "letra": "G",
                        "ambientes": 9,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 16,
                                "guardias": 4,
                                "sistemaAlarma": {
                                    "marca": "LuxurySecure",
                                    "modelo": "LS-700",
                                    "sensores": {
                                        "movimiento": 12,
                                        "puertas": 7,
                                        "ventanas": 11,
                                        "configuracion": {
                                            "zonas": ["showroom", "almacen", "taller", "boutique"],
                                            "horarios": {
                                                "activacion": "21:00",
                                                "desactivacion": "08:00",
                                                "modoVacaciones": true
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Diseño y Producción",
                    "empleados": 78,
                    "colecciones": {
                        "primavera_verano_2024": {
                            "piezas": 145,
                            "diseñadores": {
                                "principal": "Isabella Rossi",
                                "equipo": 12,
                                "proceso": {
                                    "investigacion": {
                                        "tendencias": ["minimalismo", "sostenibilidad", "vintage"],
                                        "materiales": {
                                            "organicos": true,
                                            "reciclados": true,
                                            "proveedores": {
                                                "principales": {
                                                    "nombre": "EcoFabrics Milano",
                                                    "certificacion": {
                                                        "gots": true,
                                                        "oeko_tex": true,
                                                        "auditoria": {
                                                            "frecuencia": "anual",
                                                            "ultima": "2024-03-15"
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 18500000,
                "gastos": 12300000
            }
        },
        {
            "id": 8,
            "nombre": "AutoParts Manufacturing",
            "fundacion": 2005,
            "sede": {
                "pais": "Alemania",
                "ciudad": "Stuttgart",
                "direccion": {
                    "calle": "Industriestraße",
                    "numero": 45,
                    "piso": 1,
                    "departamento": {
                        "letra": "H",
                        "ambientes": 15,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 30,
                                "guardias": 8,
                                "sistemaAlarma": {
                                    "marca": "IndustrieSecure",
                                    "modelo": "IS-1200",
                                    "sensores": {
                                        "movimiento": 25,
                                        "puertas": 12,
                                        "ventanas": 18,
                                        "configuracion": {
                                            "zonas": ["produccion", "almacen", "calidad", "embarque", "oficinas"],
                                            "horarios": {
                                                "activacion": "18:00",
                                                "desactivacion": "05:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Manufactura",
                    "empleados": 340,
                    "lineas_produccion": {
                        "cantidad": 8,
                        "capacidad_diaria": 5000,
                        "maquinaria": {
                            "cnc": {
                                "cantidad": 45,
                                "fabricante": {
                                    "nombre": "DMG MORI",
                                    "modelo": "NHX 5000",
                                    "especificaciones": {
                                        "ejes": 5,
                                        "precision": "0.001mm",
                                        "mantenimiento": {
                                            "preventivo": {
                                                "frecuencia": "semanal",
                                                "tecnico": {
                                                    "certificacion": "DMG MORI Certified",
                                                    "experiencia": {
                                                        "años": 8,
                                                        "especialidades": ["hidráulica", "neumática", "electrónica"]
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 45000000,
                "gastos": 32000000
            }
        },
        {
            "id": 9,
            "nombre": "FinTech Innovations",
            "fundacion": 2020,
            "sede": {
                "pais": "Reino Unido",
                "ciudad": "Londres",
                "direccion": {
                    "calle": "Canary Wharf",
                    "numero": 1,
                    "piso": 35,
                    "departamento": {
                        "letra": "I",
                        "ambientes": 11,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 22,
                                "guardias": 5,
                                "sistemaAlarma": {
                                    "marca": "BankSecure",
                                    "modelo": "BS-1500",
                                    "sensores": {
                                        "movimiento": 16,
                                        "puertas": 9,
                                        "ventanas": 13,
                                        "configuracion": {
                                            "zonas": ["trading_floor", "servidores", "oficinas", "bóveda"],
                                            "horarios": {
                                                "activacion": "00:00",
                                                "desactivacion": "00:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Desarrollo Blockchain",
                    "empleados": 42,
                    "productos": {
                        "cryptowallet": {
                            "usuarios": 500000,
                            "versiones": {
                                "movil": "3.2.1",
                                "web": "2.8.5",
                                "desktop": {
                                    "version": "4.0.2",
                                    "plataformas": ["Windows", "macOS", "Linux"],
                                    "seguridad": {
                                        "encriptacion": "AES-256",
                                        "autenticacion": {
                                            "biometrica": true,
                                            "dos_factores": true,
                                            "hardware_wallet": {
                                                "compatibles": ["Ledger", "Trezor"],
                                                "protocolos": {
                                                    "comunicacion": "USB HID",
                                                    "firmware": {
                                                        "verificacion": "firma digital",
                                                        "actualizaciones": "OTA seguras"
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 15800000,
                "gastos": 11200000
            }
        },
        {
            "id": 10,
            "nombre": "AgroTech Farms",
            "fundacion": 2014,
            "sede": {
                "pais": "Países Bajos",
                "ciudad": "Amsterdam",
                "direccion": {
                    "calle": "Zuidas Business District",
                    "numero": 250,
                    "piso": 6,
                    "departamento": {
                        "letra": "J",
                        "ambientes": 8,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 15,
                                "guardias": 3,
                                "sistemaAlarma": {
                                    "marca": "AgroSecure",
                                    "modelo": "AS-500",
                                    "sensores": {
                                        "movimiento": 11,
                                        "puertas": 6,
                                        "ventanas": 10,
                                        "configuracion": {
                                            "zonas": ["laboratorio", "invernaderos", "almacen", "oficinas"],
                                            "horarios": {
                                                "activacion": "20:00",
                                                "desactivacion": "06:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Agricultura Vertical",
                    "empleados": 68,
                    "instalaciones": {
                        "invernaderos": {
                            "cantidad": 12,
                            "superficie_total": "50000m2",
                            "tecnologia": {
                                "hidroponia": true,
                                "iluminacion": {
                                    "tipo": "LED",
                                    "espectro": "full spectrum",
                                    "control": {
                                        "automatizado": true,
                                        "sensores": {
                                            "luz": 240,
                                            "temperatura": 180,
                                            "humedad": {
                                                "cantidad": 150,
                                                "precision": "±2%",
                                                "sistema": {
                                                    "marca": "GrowTech",
                                                    "modelo": "GT-Pro",
                                                    "integracion": {
                                                        "software": "FarmOS",
                                                        "cloud": {
                                                            "proveedor": "AWS",
                                                            "region": "eu-west-1"
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 7200000,
                "gastos": 5100000
            }
        },
        {
            "id": 11,
            "nombre": "CyberSecurity Elite",
            "fundacion": 2017,
            "sede": {
                "pais": "Israel",
                "ciudad": "Tel Aviv",
                "direccion": {
                    "calle": "Rothschild Boulevard",
                    "numero": 88,
                    "piso": 10,
                    "departamento": {
                        "letra": "K",
                        "ambientes": 9,
                        "servicios": {
                            "internet": true,
                            "seguridad": {
                                "camaras": 28,
                                "guardias": 7,
                                "sistemaAlarma": {
                                    "marca": "MilitaryGrade",
                                    "modelo": "MG-2000",
                                    "sensores": {
                                        "movimiento": 20,
                                        "puertas": 11,
                                        "ventanas": 15,
                                        "configuracion": {
                                            "zonas": ["soc", "laboratorio_malware", "oficinas", "sala_guerra"],
                                            "horarios": {
                                                "activacion": "00:00",
                                                "desactivacion": "00:00",
                                                "modoVacaciones": false
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "departamentos": [
                {
                    "nombre": "Threat Intelligence",
                    "empleados": 55,
                    "operaciones": {
                        "soc": {
                            "analistas": 24,
                            "turnos": "24/7",
                            "herramientas": {
                                "siem": {
                                    "nombre": "Splunk Enterprise",
                                    "version": "9.1.2",
                                    "integracion": {
                                        "fuentes_datos": 450,
                                        "eventos_dia": 50000000,
                                        "analisis": {
                                            "machine_learning": true,
                                            "comportamiento": {
                                                "baseline": "30 días",
                                                "anomalias": {
                                                    "detectadas_mes": 1200,
                                                    "verdaderos_positivos": {
                                                        "porcentaje": 87,
                                                        "respuesta": {
                                                            "tiempo_medio": "4.5 minutos",
                                                            "automatizacion": "65%"
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            ],
            "finanzas": {
                "año": 2024,
                "ingresos": 22000000,
                "gastos": 14500000
            }
        }
    ]
}

export { empresas };