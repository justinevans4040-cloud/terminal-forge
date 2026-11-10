/** Allowlisted ForgeFront subject-app labs. Generated from AI/ML cert course. Not part of the 18-track rewrite. */
export const FORGEFRONT_INBOUND_SCENARIOS = {
  "tf-ai-ml-foundations-01": {
    "scenarioId": "tf-ai-ml-foundations-01",
    "title": {
      "en": "AI / ML foundations scored lab",
      "es": "Laboratorio calificado de fundamentos AI / ML"
    },
    "objectives": {
      "en": [
        "Frame a prediction problem before touching a library",
        "Name inputs, decision, and observable result"
      ],
      "es": [
        "Enmarca un problema de predicción antes de usar una librería",
        "Nombra entradas, decisión y resultado observable"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes name one real decision from your life or work with inputs and observable result (40+ characters).",
      "es": "Responde los tres ítems y en notas nombra una decisión real de tu vida o trabajo con entradas y resultado observable (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "The first artifact of an ML project is:",
          "es": "El primer artefacto de un proyecto ML es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A trained pickle file",
              "es": "Un pickle entrenado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A problem card: decision, allowed inputs, wrong-answer definition",
              "es": "Una tarjeta de problema: decisión, entradas permitidas, definición de error"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A logo for the model",
              "es": "Un logo para el modelo"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Which is a legal input for a same-day no-show flag?",
          "es": "¿Cuál es una entrada legal para una alerta de inasistencia el mismo día?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Prior no-shows known at booking",
              "es": "Inasistencias previas conocidas al reservar"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The nurse’s note written after the miss",
              "es": "La nota de enfermería escrita después de la falta"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Next month’s influenza forecast used as if it were already observed",
              "es": "El pronóstico de gripe del mes siguiente usado como si ya se hubiera observado"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "The observable result must be:",
          "es": "El resultado observable debe ser:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A loss number from the training loop",
              "es": "Un número de pérdida del loop de entrenamiento"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Whatever the PM likes in a demo",
              "es": "Lo que le guste al PM en una demo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Something you can see in the world after the decision",
              "es": "Algo que puedas ver en el mundo después de la decisión"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-types-01": {
    "scenarioId": "tf-ai-ml-types-01",
    "title": {
      "en": "Types of ML scored lab",
      "es": "Laboratorio calificado de tipos de ML"
    },
    "objectives": {
      "en": [
        "Pick type from the feedback signal",
        "Reject hype labels"
      ],
      "es": [
        "Elige el tipo desde la señal de feedback",
        "Rechaza etiquetas de hype"
      ]
    },
    "prompt": {
      "en": "Score the items, then in notes name the feedback signal for a real problem you have (40+ characters).",
      "es": "Califica los ítems y en notas nombra la señal de feedback de un problema real (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Historical loan default labels →",
          "es": "Etiquetas históricas de impago →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Unsupervised only",
              "es": "Solo no supervisado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Supervised",
              "es": "Supervisado"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "RL because money is involved",
              "es": "RL porque hay dinero"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Find unusual login patterns with no fraud labels yet →",
          "es": "Encontrar logins raros sin etiquetas de fraude aún →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Unsupervised anomaly / structure",
              "es": "Anomalía / estructura no supervisada"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Supervised default",
              "es": "Supervisado por defecto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "RL agent",
              "es": "Agente RL"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "A robot arm gets a reward when the part is seated →",
          "es": "Un brazo robot recibe recompensa al asentar la pieza →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Supervised CSV training",
              "es": "Entrenamiento supervisado con CSV"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Unsupervised clustering",
              "es": "Clustering no supervisado"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Reinforcement learning",
              "es": "Aprendizaje por refuerzo"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-foundations-03": {
    "scenarioId": "tf-ai-ml-foundations-03",
    "title": {
      "en": "When-not-to-use-ML scored lab",
      "es": "Laboratorio calificado de cuándo no usar ML"
    },
    "objectives": {
      "en": [
        "Recognize stop signs",
        "Choose rule, wait, or refuse"
      ],
      "es": [
        "Reconocer señales de alto",
        "Elegir regla, esperar o rechazar"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name one stop sign in a real org you know (40+ characters).",
      "es": "Califica los ítems. En notas, nombra una señal de alto en una organización real (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Published password policy →",
          "es": "Política publicada de contraseñas →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Train a net",
              "es": "Entrenar una red"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Keep the rule",
              "es": "Quedarte con la regla"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "RL agent for typing",
              "es": "Agente RL para teclear"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "No way to see if the prediction was true →",
          "es": "No hay forma de ver si la predicción fue cierta →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Refuse / wait for an observable",
              "es": "Rechazar / esperar un observable"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Train harder",
              "es": "Entrenar más fuerte"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Use more dashboards",
              "es": "Usar más tableros"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Promotion labels from a biased manager →",
          "es": "Etiquetas de ascenso de un manager sesgado →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Great supervised data",
              "es": "Excelentes datos supervisados"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Fine after oversampling",
              "es": "Bien después de oversampling"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Do not train; fix the process",
              "es": "No entrenar; arreglar el proceso"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-foundations-04": {
    "scenarioId": "tf-ai-ml-foundations-04",
    "title": {
      "en": "Linear model scored lab",
      "es": "Laboratorio calificado de modelo lineal"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "prediction = 8 + 2×x. If x=3, prediction is:",
          "es": "predicción = 8 + 2×x. Si x=3, la predicción es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "14",
              "es": "14"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "5",
              "es": "5"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "24",
              "es": "24"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "The intercept is the prediction when:",
          "es": "El intercepto es la predicción cuando:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The GPU is warm",
              "es": "La GPU está caliente"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Every feature is 0",
              "es": "Toda característica es 0"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The label is 1",
              "es": "La etiqueta es 1"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "You cannot write the napkin formula. You should:",
          "es": "No puedes escribir la fórmula de servilleta. Debes:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Ship anyway",
              "es": "Publicar igual"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Add ten layers",
              "es": "Agregar diez capas"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Stop — you do not own the model yet",
              "es": "Parar — aún no eres dueño del modelo"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-foundations-05": {
    "scenarioId": "tf-ai-ml-foundations-05",
    "title": {
      "en": "Output-type scored lab",
      "es": "Laboratorio calificado de tipo de salida"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "“How many units to reorder” is:",
          "es": "«Cuántas unidades reponer» es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Regression",
              "es": "Regresión"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Classification without a number",
              "es": "Clasificación sin número"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A transformer by default",
              "es": "Un transformer por defecto"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Accuracy percent on a dollar forecast is:",
          "es": "Accuracy en porciento sobre un pronóstico en dólares es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The right check",
              "es": "El check correcto"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The wrong kind of check",
              "es": "El tipo de check equivocado"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Required by law",
              "es": "Requerido por ley"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "A ranked list of 20 SKUs is a success when:",
          "es": "Una lista rankeada de 20 SKUs es un éxito cuando:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "SKU #400 is perfect",
              "es": "El SKU #400 está perfecto"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The picker can use the top of the list",
              "es": "El picker puede usar lo de arriba de la lista"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Train accuracy is 100%",
              "es": "El accuracy de train es 100%"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-foundations-06": {
    "scenarioId": "tf-ai-ml-foundations-06",
    "title": {
      "en": "Base-rate scored lab",
      "es": "Laboratorio calificado de tasa base"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Of 108 flags (9 true, 99 false), P(real|flag) is about:",
          "es": "De 108 flags (9 ciertos, 99 falsos), P(real|flag) es cerca de:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "8%",
              "es": "8%"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "90%",
              "es": "90%"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "99%",
              "es": "99%"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "“90% accurate” hid:",
          "es": "«90% preciso» escondió:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The 99 false alarms",
              "es": "Las 99 falsas alarmas"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The GPU brand",
              "es": "La marca de GPU"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The intercept",
              "es": "El intercepto"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Before quoting a test percent you must know:",
          "es": "Antes de citar el por ciento de un test debes saber:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The base rate and both error directions",
              "es": "La tasa base y ambos sentidos de error"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only the library name",
              "es": "Solo el nombre de la librería"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The CEO’s favorite metric",
              "es": "La métrica favorita del CEO"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-data-01": {
    "scenarioId": "tf-ai-ml-data-01",
    "title": {
      "en": "Features vs leakage scored lab",
      "es": "Laboratorio calificado de características vs fuga"
    },
    "objectives": {
      "en": [
        "Separate feature, label, leak",
        "Refuse future columns"
      ],
      "es": [
        "Separar característica, etiqueta, fuga",
        "Rechazar columnas futuras"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name one column you almost treated as a feature that would not exist at decision time (40+ characters).",
      "es": "Califica. En notas, nombra una columna que casi trataste como característica y no existiría al decidir (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "income_at_apply →",
          "es": "income_at_apply →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Leak",
              "es": "Fuga"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Feature",
              "es": "Característica"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Label",
              "es": "Etiqueta"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "default_flag →",
          "es": "default_flag →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Label",
              "es": "Etiqueta"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Feature",
              "es": "Característica"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Always a feature if numeric",
              "es": "Siempre característica si es numérica"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "days_past_due_after_decision →",
          "es": "days_past_due_after_decision →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Feature",
              "es": "Característica"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Harmless extra signal",
              "es": "Señal extra inofensiva"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Leakage",
              "es": "Fuga"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-data-02": {
    "scenarioId": "tf-ai-ml-data-02",
    "title": {
      "en": "Honest splits scored lab",
      "es": "Laboratorio calificado de splits honestos"
    },
    "objectives": {
      "en": [
        "Pick split unit",
        "Reject burned tests"
      ],
      "es": [
        "Elegir unidad de split",
        "Rechazar tests quemados"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name the production unit for a real dataset you know (40+).",
      "es": "Califica. En notas, nombra la unidad de producción de un dataset real (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Weekly demand forecast → split by",
          "es": "Pronóstico semanal de demanda → partir por"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Random row",
              "es": "Fila aleatoria"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Time (past / future weeks)",
              "es": "Tiempo (semanas pasadas / futuras)"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Whoever shouts loudest",
              "es": "Quien grite más"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Many visits per patient → split by",
          "es": "Muchas visitas por paciente → partir por"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Patient",
              "es": "Paciente"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Visit row",
              "es": "Fila de visita"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Lab machine serial only",
              "es": "Solo serie de la máquina de lab"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "You tuned hyperparameters on the test hospital. The test is:",
          "es": "Tunaste hiperparámetros en el hospital de test. El test está:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Still valid",
              "es": "Sigue válido"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Valid if AUC is high",
              "es": "Válido si el AUC es alto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Burned",
              "es": "Quemado"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-data-03": {
    "scenarioId": "tf-ai-ml-data-03",
    "title": {
      "en": "Missingness scored lab",
      "es": "Laboratorio calificado de faltantes"
    },
    "objectives": {
      "en": [
        "Split before impute",
        "Refuse label-based fills"
      ],
      "es": [
        "Partir antes de imputar",
        "Rechazar rellenos con etiqueta"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, describe one null in a real table and what it meant (40+).",
      "es": "Califica. En notas, describe un nulo de una tabla real y qué significaba (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Fit imputer on",
          "es": "Ajustar imputador en"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Whole CSV first",
              "es": "Todo el CSV primero"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Train after split",
              "es": "Train después del split"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Test only",
              "es": "Solo test"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Fill with mean of the positive label class?",
          "es": "¿Rellenar con la media de la clase positiva?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "No — label leakage",
              "es": "No — fuga de etiqueta"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Yes always",
              "es": "Sí siempre"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Yes if n > 1000",
              "es": "Sí si n > 1000"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Missing-at-apply indicator",
          "es": "Indicador de faltante al solicitar"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Always illegal",
              "es": "Siempre ilegal"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Same as using post-default collections",
              "es": "Igual que usar cobranza post-impago"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Can be a legal feature",
              "es": "Puede ser característica legal"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-data-04": {
    "scenarioId": "tf-ai-ml-data-04",
    "title": {
      "en": "Scale and encode scored lab",
      "es": "Laboratorio calificado de escala y encoding"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Fit the scaler:",
          "es": "Ajusta el scaler:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "On test first",
              "es": "En test primero"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "On train only",
              "es": "Solo en train"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "On the label mean",
              "es": "En la media de la etiqueta"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "One-hot a state using test-only values is:",
          "es": "Hacer one-hot de un estado con valores solo de test es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Peeking",
              "es": "Mirar"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Required",
              "es": "Requerido"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Unsupervised",
              "es": "No supervisado"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Income in cents vs kids as a count, unscaled, in a linear model:",
          "es": "Ingreso en centavos vs hijos como conteo, sin escalar, en un lineal:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Always fair",
              "es": "Siempre justo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Can become a unit war the weights cannot honestly referee",
              "es": "Puede volverse una guerra de unidades que los pesos no pueden arbitrar con honestidad"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Illegal in Python",
              "es": "Ilegal en Python"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-data-05": {
    "scenarioId": "tf-ai-ml-data-05",
    "title": {
      "en": "Unsupervised scored lab",
      "es": "Laboratorio calificado no supervisado"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "A cluster is:",
          "es": "Un cluster es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A group by similarity, not automatically a decision",
              "es": "Un grupo por similitud, no automáticamente una decisión"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A legal deny",
              "es": "Un rechazo legal"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The label",
              "es": "La etiqueta"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "PCA without a human sentence for the axis is:",
          "es": "PCA sin una frase humana para el eje es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A plot you do not own yet",
              "es": "Un plot del que aún no eres dueño"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A shipped policy",
              "es": "Una política publicada"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "PII",
              "es": "PII"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "To turn exploration into a product you need:",
          "es": "Para volver exploración en producto necesitas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A checkable label and a named action",
              "es": "Una etiqueta comprobable y una acción nombrada"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only more clusters",
              "es": "Solo más clusters"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A bigger k",
              "es": "Un k más grande"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-01": {
    "scenarioId": "tf-ai-ml-train-01",
    "title": {
      "en": "Train vs memorize scored lab",
      "es": "Laboratorio calificado de entrenar vs memorizar"
    },
    "objectives": {
      "en": [
        "Hold out first",
        "Name overfit vs underfit"
      ],
      "es": [
        "Reservar primero",
        "Nombrar sobreajuste vs subajuste"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes: 1000 rows — how many test, when you fit, what train-high/test-low means (40+).",
      "es": "Califica. En notas: 1000 filas — cuántas test, cuándo ajustas, qué significa train alto/test bajo (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "First step with 1000 labeled rows:",
          "es": "Primer paso con 1000 filas etiquetadas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Fit all of them",
              "es": "Ajustarlas todas"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Hold out test before any fit",
              "es": "Reservar test antes de ajustar"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Delete 900 rows for speed",
              "es": "Borrar 900 filas por velocidad"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Train high, test low:",
          "es": "Train alto, test bajo:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Overfit",
              "es": "Sobreajuste"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Underfit",
              "es": "Subajuste"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Proof of intelligence",
              "es": "Prueba de inteligencia"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Both low:",
          "es": "Ambos bajos:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Ship it",
              "es": "Publícalo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Perfect calibration",
              "es": "Calibración perfecta"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Underfit or weak features",
              "es": "Subajuste o features débiles"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-02": {
    "scenarioId": "tf-ai-ml-train-02",
    "title": {
      "en": "Loss vs understanding scored lab",
      "es": "Laboratorio calificado de pérdida vs comprensión"
    },
    "objectives": {
      "en": [
        "Define loss as a policy",
        "Reject zero-train-loss theater"
      ],
      "es": [
        "Definir la pérdida como política",
        "Rechazar teatro de pérdida-cero"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name which error your next loss should punish more and why (40+).",
      "es": "Califica. En notas, nombra qué error debe castigar más tu próxima pérdida y por qué (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Loss is computed against:",
          "es": "La pérdida se calcula contra:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Brand guidelines",
              "es": "Guías de marca"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Labels on the data you evaluate",
              "es": "Etiquetas en los datos que evalúas"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "GPU temperature",
              "es": "Temperatura de GPU"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Zero train loss means:",
          "es": "Pérdida de train en cero significa:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Maybe memorized — check test",
              "es": "Quizá memorizó — revisa test"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Ship",
              "es": "Publica"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Causal discovery complete",
              "es": "Descubrimiento causal completo"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Changing loss to punish missed fraud more is:",
          "es": "Cambiar la pérdida para castigar más el fraude no visto es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Just a plot style",
              "es": "Solo un estilo de gráfica"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Illegal",
              "es": "Ilegal"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A product/policy choice",
              "es": "Una elección de producto/política"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-03": {
    "scenarioId": "tf-ai-ml-train-03",
    "title": {
      "en": "Sealed test scored lab",
      "es": "Laboratorio calificado de test sellado"
    },
    "objectives": {
      "en": [
        "Tune on validation",
        "Keep test sealed"
      ],
      "es": [
        "Tunear en validación",
        "Mantener test sellado"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, describe how you will keep one slice sealed on your next project (40+).",
      "es": "Califica. En notas, describe cómo mantendrás un slice sellado en tu próximo proyecto (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Search knobs on:",
          "es": "Buscar perillas en:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Test",
              "es": "Test"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Validation",
              "es": "Validación"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Production only",
              "es": "Solo producción"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "12 peeks at test →",
          "es": "12 miradas a test →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Test burned",
              "es": "Test quemado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Better science",
              "es": "Mejor ciencia"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Unsupervised bonus",
              "es": "Bonus no supervisado"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Time-series CV should:",
          "es": "La CV de series de tiempo debe:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Shuffle all days",
              "es": "Barajar todos los días"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Ignore order",
              "es": "Ignorar el orden"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Respect time order",
              "es": "Respetar el orden temporal"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-04": {
    "scenarioId": "tf-ai-ml-train-04",
    "title": {
      "en": "Loss and descent scored lab",
      "es": "Laboratorio calificado de pérdida y descenso"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Guess 1, truth 4. Squared error?",
          "es": "Conjetura 1, verdad 4. ¿Error al cuadrado?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "3",
              "es": "3"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "9",
              "es": "9"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "5",
              "es": "5"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Descent sees:",
          "es": "El descenso ve:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Your loss on the rows you fed it",
              "es": "Tu pérdida en las filas que le diste"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The true causal graph",
              "es": "El grafo causal verdadero"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Next quarter automatically",
              "es": "El próximo trimestre en automático"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Stop training when:",
          "es": "Para de entrenar cuando:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Train loss is exactly 0",
              "es": "La pérdida de train es exactamente 0"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A sealed check says further train gains are not helping the world you care about",
              "es": "Un check sellado dice que más ganancias en train no ayudan al mundo que te importa"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The GPU is bored",
              "es": "La GPU está aburrida"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-05": {
    "scenarioId": "tf-ai-ml-train-05",
    "title": {
      "en": "Regularization scored lab",
      "es": "Laboratorio calificado de regularización"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "A tax on large weights is called:",
          "es": "Un impuesto a pesos grandes se llama:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Regularization",
              "es": "Regularización"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Reinforcement",
              "es": "Refuerzo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Ranking",
              "es": "Ranking"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Pick the tax strength on:",
          "es": "Elige la fuerza del impuesto en:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Sealed test",
              "es": "Test sellado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Validation",
              "es": "Validación"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The CEO’s birthday",
              "es": "El cumpleaños del CEO"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Regularization replaces:",
          "es": "La regularización reemplaza:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Nothing — you still need an honest split and a real check",
              "es": "Nada — igual necesitas un split honesto y un check real"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Ethics review",
              "es": "Revisión ética"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The need for features",
              "es": "La necesidad de características"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-train-06": {
    "scenarioId": "tf-ai-ml-train-06",
    "title": {
      "en": "Trees and boosting scored lab",
      "es": "Laboratorio calificado de árboles y boosting"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Weekend AND after 5pm without hand-built columns is easiest in:",
          "es": "Fin de semana Y después de las 5 sin columnas a mano es más fácil en:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A tree-style split",
              "es": "Un corte estilo árbol"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A one-weight linear model with no extra feature",
              "es": "Un lineal de un peso sin característica extra"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A random number",
              "es": "Un número aleatorio"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "A forest is:",
          "es": "Un bosque es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "One infinitely deep tree",
              "es": "Un árbol infinitamente profundo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Many trees whose votes are combined",
              "es": "Muchos árboles cuyos votos se combinan"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A neural net with extra GPUs",
              "es": "Una red con GPU extra"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "More boosting rounds after validation peaked:",
          "es": "Más rondas de boosting después del pico de validación:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Are required",
              "es": "Son obligatorias"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Often overfit",
              "es": "A menudo sobreajustan"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Remove leakage",
              "es": "Quitan la fuga"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-01": {
    "scenarioId": "tf-ai-ml-eval-01",
    "title": {
      "en": "Confusion-matrix scored lab",
      "es": "Laboratorio calificado de matriz de confusión"
    },
    "objectives": {
      "en": [
        "Name FP vs FN",
        "Refuse one-number theater"
      ],
      "es": [
        "Nombrar FP vs FN",
        "Rechazar teatro de un número"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, pick a real decision and name which error costs more (40+).",
      "es": "Califica. En notas, elige una decisión real y nombra qué error cuesta más (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Always predicting the majority class inflates:",
          "es": "Siempre predecir la clase mayoritaria infla:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Causal validity",
              "es": "Validez causal"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Accuracy",
              "es": "Accuracy"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Contest rights",
              "es": "Derechos de impugnación"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "False positive in fraud freeze:",
          "es": "Falso positivo al congelar por fraude:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Hurt a good customer",
              "es": "Lastima a un buen cliente"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Missed fraud",
              "es": "Fraude no visto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A GPU issue",
              "es": "Un problema de GPU"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Start evaluation by:",
          "es": "Empieza la evaluación:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Picking the largest leaderboard number",
              "es": "Eligiendo el número más grande del leaderboard"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Deleting the test set",
              "es": "Borrando el test"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Naming the four cells and who pays",
              "es": "Nombrando las cuatro celdas y quién paga"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-02": {
    "scenarioId": "tf-ai-ml-eval-02",
    "title": {
      "en": "Threshold policy scored lab",
      "es": "Laboratorio calificado de política de umbral"
    },
    "objectives": {
      "en": [
        "Define precision vs recall",
        "Treat 0.5 as unjustified until costs are named"
      ],
      "es": [
        "Definir precisión vs recall",
        "Tratar 0.5 como injustificado hasta nombrar costos"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, say which way you would move threshold for a real alarm and who pays (40+).",
      "es": "Califica. En notas, di hacia dónde moverías el umbral en una alarma real y quién paga (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Recall =",
          "es": "Recall ="
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "True alarms / all alarms",
              "es": "Alarmas ciertas / todas las alarmas"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Caught events / all real events",
              "es": "Eventos cazados / todos los reales"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Parameters updated",
              "es": "Parámetros actualizados"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Precision =",
          "es": "Precisión ="
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "True alarms / all alarms",
              "es": "Alarmas ciertas / todas las alarmas"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Caught events / all real events",
              "es": "Eventos cazados / todos los reales"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Epoch count",
              "es": "Conteo de épocas"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "0.5 is:",
          "es": "0.5 es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Sacred",
              "es": "Sagrado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Illegal to change",
              "es": "Ilegal de cambiar"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A starting point, not a law",
              "es": "Un punto de partida, no una ley"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-03": {
    "scenarioId": "tf-ai-ml-eval-03",
    "title": {
      "en": "Baseline scored lab",
      "es": "Laboratorio calificado de baseline"
    },
    "objectives": {
      "en": [
        "Name a dummy",
        "Refuse accuracy-only on rare events"
      ],
      "es": [
        "Nombrar un dummy",
        "Rechazar solo-accuracy en eventos raros"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name the dummy you will report next to your next model (40+).",
      "es": "Califica. En notas, nombra el dummy que reportarás junto a tu próximo modelo (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "1% event, always predict negative → accuracy ~",
          "es": "Evento 1%, siempre predecir negativo → accuracy ~"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "1%",
              "es": "1%"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "99%",
              "es": "99%"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "50%",
              "es": "50%"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Cannot beat dummy on costly error →",
          "es": "No puedes vencer dummy en error costoso →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Do not ship the celebration",
              "es": "No publiques la celebración"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Ship anyway",
              "es": "Publica igual"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Delete labels",
              "es": "Borra etiquetas"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Forecast dummy often is:",
          "es": "El dummy de pronóstico suele ser:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A random forest with 500 trees",
              "es": "Un random forest de 500 árboles"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "BERT",
              "es": "BERT"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Last period / naive seasonal copy",
              "es": "Período previo / copia naive estacional"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-04": {
    "scenarioId": "tf-ai-ml-eval-04",
    "title": {
      "en": "Matrix arithmetic scored lab",
      "es": "Laboratorio calificado de aritmética de matriz"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "TP=15, FP=35. Precision?",
          "es": "TP=15, FP=35. ¿Precisión?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "0.30",
              "es": "0.30"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "0.75",
              "es": "0.75"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "0.96",
              "es": "0.96"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "TP=15, FN=5. Recall?",
          "es": "TP=15, FN=5. ¿Recall?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "0.30",
              "es": "0.30"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "0.75",
              "es": "0.75"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "1.00",
              "es": "1.00"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Four cells must sum to:",
          "es": "Las cuatro celdas deben sumar:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The number of people you scored",
              "es": "El número de personas que puntuaste"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Always 1",
              "es": "Siempre 1"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The learning rate",
              "es": "El learning rate"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-05": {
    "scenarioId": "tf-ai-ml-eval-05",
    "title": {
      "en": "ROC scored lab",
      "es": "Laboratorio calificado de ROC"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "ROC y-axis is:",
          "es": "El eje y de ROC es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Recall / TPR",
              "es": "Recall / TPR"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Accuracy",
              "es": "Accuracy"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Learning rate",
              "es": "Learning rate"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "AUC averages:",
          "es": "AUC promedia:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Thresholds you may never use",
              "es": "Umbrales que quizá nunca uses"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only the staffed point",
              "es": "Solo el punto staffeado"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "PII fields",
              "es": "Campos PII"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Same AUC, 1% vs 40% base rate:",
          "es": "Mismo AUC, tasa base 1% vs 40%:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Precision at your threshold can still be wildly different",
              "es": "La precisión en tu umbral igual puede ser salvajemente distinta"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Precision is guaranteed identical",
              "es": "La precisión está garantizada idéntica"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "ROC is illegal",
              "es": "ROC es ilegal"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-06": {
    "scenarioId": "tf-ai-ml-eval-06",
    "title": {
      "en": "Calibration scored lab",
      "es": "Laboratorio calificado de calibración"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "70% printed, 40% observed in that bucket:",
          "es": "70% impreso, 40% observado en esa cubeta:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Miscalibrated / overconfident",
              "es": "Mal calibrado / exceso de confianza"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Perfect",
              "es": "Perfecto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A ROC axis",
              "es": "Un eje ROC"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "When a human treats the score as a chance you need:",
          "es": "Cuando un humano trata el score como chance necesitas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A calibration check, not only AUC",
              "es": "Un check de calibración, no solo AUC"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "More layers",
              "es": "Más capas"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A cluster name",
              "es": "Un nombre de cluster"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Recalibrate using:",
          "es": "Recalibra usando:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Validation, not test shopping",
              "es": "Validación, no shopping de test"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The sealed test until the plot is cute",
              "es": "El test sellado hasta que el plot se vea lindo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The label mean of the whole CSV",
              "es": "La media de etiqueta de todo el CSV"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-eval-07": {
    "scenarioId": "tf-ai-ml-eval-07",
    "title": {
      "en": "F1 scored lab",
      "es": "Laboratorio calificado de F1"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "2×0.4×0.8/(0.4+0.8) ≈",
          "es": "2×0.4×0.8/(0.4+0.8) ≈"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "0.53",
              "es": "0.53"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "1.2",
              "es": "1.2"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "0.32",
              "es": "0.32"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "F1 improved, costly FN got worse. Verdict:",
          "es": "F1 mejoró, FN caro empeoró. Veredicto:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Wrong number optimized",
              "es": "Número equivocado optimizado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Ship",
              "es": "Publicar"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "AUC is 1",
              "es": "AUC es 1"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Pick the metric after you:",
          "es": "Elige la métrica después de:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Name which cell costs more",
              "es": "Nombrar qué celda cuesta más"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Maximize F1 by habit",
              "es": "Maximizar F1 por costumbre"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Hide the dummy",
              "es": "Esconder el dummy"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-01": {
    "scenarioId": "tf-ai-ml-neural-01",
    "title": {
      "en": "Neural transform scored lab",
      "es": "Laboratorio calificado de transform neuronal"
    },
    "objectives": {
      "en": [
        "Name input and output",
        "Reject depth-as-magic"
      ],
      "es": [
        "Nombrar entrada y salida",
        "Rechazar profundidad-como-magia"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes: input units, output decision, one thing depth cannot invent (40+).",
      "es": "Califica. En notas: unidades de entrada, decisión de salida, una cosa que la profundidad no puede inventar (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Net structure is basically:",
          "es": "La estructura de la red es básicamente:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A person",
              "es": "Una persona"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Stacked transforms: in → representation → decision",
              "es": "Transforms apilados: entra → representación → decisión"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A legal contract",
              "es": "Un contrato legal"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "More layers automatically means:",
          "es": "Más capas automáticamente significa:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Nothing — capacity can memorize",
              "es": "Nada — la capacidad puede memorizar"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "More understanding",
              "es": "Más comprensión"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Fairness",
              "es": "Equidad"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Mismatched output decision is:",
          "es": "Una decisión de salida desajustada es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "AGI",
              "es": "AGI"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A valid medical device",
              "es": "Un dispositivo médico válido"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Failure of problem framing, not a miracle",
              "es": "Fallo de marco del problema, no un milagro"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-02": {
    "scenarioId": "tf-ai-ml-neural-02",
    "title": {
      "en": "Capacity check scored lab",
      "es": "Laboratorio calificado de chequeo de capacidad"
    },
    "objectives": {
      "en": [
        "Treat capacity as risk",
        "Regularize with a real check"
      ],
      "es": [
        "Tratar capacidad como riesgo",
        "Regularizar con un check real"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name one constraint and one sealed check you will use (40+).",
      "es": "Califica. En notas, nombra una restricción y un check sellado que usarás (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Huge net, tiny labels, no check →",
          "es": "Red enorme, pocas etiquetas, sin check →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Understanding",
              "es": "Comprensión"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Likely memorization",
              "es": "Memorización probable"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Fairness complete",
              "es": "Equidad completa"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Tune regularization on:",
          "es": "Tunear regularización en:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Validation, not test",
              "es": "Validación, no test"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Test until pretty",
              "es": "Test hasta que se vea bonito"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Production logs only",
              "es": "Solo logs de producción"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Parameter count alone:",
          "es": "El conteo de parámetros solo:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Is the score",
              "es": "Es el score"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Replaces evaluation",
              "es": "Reemplaza la evaluación"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Is not a decision metric",
              "es": "No es una métrica de decisión"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-03": {
    "scenarioId": "tf-ai-ml-neural-03",
    "title": {
      "en": "Representation honesty scored lab",
      "es": "Laboratorio calificado de honestidad de representación"
    },
    "objectives": {
      "en": [
        "Define sketch without magic",
        "Require local check before reuse"
      ],
      "es": [
        "Definir bosquejo sin magia",
        "Exigir check local antes de reutilizar"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name one reuse you would refuse and why (40+).",
      "es": "Califica. En notas, nombra una reutilización que rechazarías y por qué (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Embedding =",
          "es": "Embedding ="
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A soul",
              "es": "Un alma"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A number list for a training job",
              "es": "Una lista de números para un trabajo de entrenamiento"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Proof of consent",
              "es": "Prueba de consentimiento"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Honest reuse needs:",
          "es": "La reutilización honesta necesita:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Your decision + your check",
              "es": "Tu decisión + tu check"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only stars on GitHub",
              "es": "Solo estrellas en GitHub"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "No labels ever",
              "es": "Nunca etiquetas"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Borrowed sketch → high-stakes choice, no local labels:",
          "es": "Bosquejo prestado → elección de alto riesgo, sin etiquetas locales:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Ship it",
              "es": "Publícalo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Science complete",
              "es": "Ciencia completa"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Refuse",
              "es": "Rechaza"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-04": {
    "scenarioId": "tf-ai-ml-neural-04",
    "title": {
      "en": "Neuron and backprop scored lab",
      "es": "Laboratorio calificado de neurona y backprop"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "z=3, ReLU(z)=",
          "es": "z=3, ReLU(z)="
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "0",
              "es": "0"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "3",
              "es": "3"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "−3",
              "es": "−3"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "A layer is:",
          "es": "Una capa es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Many neurons on the same inputs with different weights",
              "es": "Muchas neuronas sobre las mismas entradas con pesos distintos"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "One CSV column",
              "es": "Una columna de CSV"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "The test set",
              "es": "El test"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Backprop without an honest loss is:",
          "es": "Backprop sin una pérdida honesta es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Still wisdom",
              "es": "Igual sabiduría"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A diligent way to learn the wrong job",
              "es": "Una forma diligente de aprender el trabajo equivocado"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Illegal",
              "es": "Ilegal"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-05": {
    "scenarioId": "tf-ai-ml-neural-05",
    "title": {
      "en": "Convolution scored lab",
      "es": "Laboratorio calificado de convolución"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "A sliding 3×3 weighted patch is:",
          "es": "Un parche 3×3 ponderado que se desliza es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A convolution filter",
              "es": "Un filtro de convolución"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "An intercept-only model",
              "es": "Un modelo solo de intercepto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A ranker of SKUs",
              "es": "Un ranker de SKUs"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Same scratch, two corners, shared weights:",
          "es": "El mismo rayón, dos esquinas, pesos compartidos:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The detector can fire in both places without a new model per pixel",
              "es": "El detector puede disparar en ambos lados sin un modelo nuevo por píxel"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Impossible",
              "es": "Imposible"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Only works if you flatten first",
              "es": "Solo funciona si aplastas primero"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "No night photos in train, night shift in production:",
          "es": "Sin fotos de noche en train, turno de noche en producción:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Expect failure until you show night (or refuse the shift)",
              "es": "Espera fallo hasta que muestres noche (o rechaza el turno)"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "CNNs hallucinate night safely",
              "es": "Las CNN alucinan noche con seguridad"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Just add pooling",
              "es": "Solo agrega pooling"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-neural-06": {
    "scenarioId": "tf-ai-ml-neural-06",
    "title": {
      "en": "LLM honesty scored lab",
      "es": "Laboratorio calificado de honestidad de LLM"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Next-token prediction is:",
          "es": "Predecir el siguiente token es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The usual training job of a language model",
              "es": "El trabajo usual de entrenamiento de un modelo de lenguaje"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A warehouse physics engine",
              "es": "Un motor de física de almacén"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A fairness certificate",
              "es": "Un certificado de equidad"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Fluent denial letter vs approve/deny decision:",
          "es": "Carta de negación fluida vs decisión aprobar/negar:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "The letter is not the decision system",
              "es": "La carta no es el sistema de decisión"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The letter replaces the classifier",
              "es": "La carta reemplaza al clasificador"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Fake citations are required",
              "es": "Las citas falsas son requeridas"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Chatbot “knows inventory” with no system query:",
          "es": "Chatbot que «conoce el inventario» sin consultar el sistema:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Improvising — refuse or connect the system of record",
              "es": "Improvisando — rechaza o conecta el sistema de registro"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Fine if the prose is confident",
              "es": "Bien si la prosa es segura"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A CNN will fix it",
              "es": "Una CNN lo arregla"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-01": {
    "scenarioId": "tf-ai-ml-mlops-01",
    "title": {
      "en": "Owners and drift scored lab",
      "es": "Laboratorio calificado de dueños y drift"
    },
    "objectives": {
      "en": [
        "Name owners",
        "Spot drift that is not train loss"
      ],
      "es": [
        "Nombrar dueños",
        "Detectar drift que no es pérdida de train"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name the owner after ship and one drift signal that is not train loss (40+).",
      "es": "Califica. En notas, nombra al dueño después de publicar y una señal de drift que no sea pérdida de train (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "After ship you need:",
          "es": "Después de publicar necesitas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Nobody on call",
              "es": "Nadie de guardia"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Named owners",
              "es": "Dueños nombrados"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Only a GIF",
              "es": "Solo un GIF"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Drift ≠",
          "es": "Drift ≠"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A training-script typo by definition",
              "es": "Un typo del script de train por definición"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The world moving",
              "es": "El mundo moviéndose"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "An ops issue",
              "es": "Un tema de ops"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Train-loss monitor in prod:",
          "es": "Monitor de pérdida de train en prod:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Complete",
              "es": "Completo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Best possible",
              "es": "Lo mejor posible"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Wrong room",
              "es": "Cuarto equivocado"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-02": {
    "scenarioId": "tf-ai-ml-mlops-02",
    "title": {
      "en": "Monitoring scored lab",
      "es": "Laboratorio calificado de monitoreo"
    },
    "objectives": {
      "en": [
        "Choose production signals",
        "Attach humans to alerts"
      ],
      "es": [
        "Elegir señales de producción",
        "Pegar humanos a las alertas"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, list one input, one volume, and one outcome monitor for a real system (40+).",
      "es": "Califica. En notas, lista un monitor de entrada, uno de volumen y uno de resultado para un sistema real (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Watch in prod:",
          "es": "Mirar en prod:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Only train loss",
              "es": "Solo pérdida de train"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Inputs, volume, outcomes",
              "es": "Entradas, volumen, resultados"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Only README badges",
              "es": "Solo badges del README"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Predictions without outcomes:",
          "es": "Predicciones sin resultados:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Incomplete monitoring",
              "es": "Monitoreo incompleto"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Done",
              "es": "Listo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Better than checks",
              "es": "Mejor que checks"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Alerts need:",
          "es": "Las alertas necesitan:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A nicer color",
              "es": "Un color más lindo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "To be hidden from ops",
              "es": "Esconderse de ops"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A human on-call",
              "es": "Un humano de guardia"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-03": {
    "scenarioId": "tf-ai-ml-mlops-03",
    "title": {
      "en": "Rollback scored lab",
      "es": "Laboratorio calificado de rollback"
    },
    "objectives": {
      "en": [
        "Require rollback",
        "Name plug-pull authority"
      ],
      "es": [
        "Exigir rollback",
        "Nombrar autoridad de enchufe"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name who can disable your next model and what you revert to (40+).",
      "es": "Califica. En notas, nombra quién puede desactivar tu próximo modelo y a qué reviertes (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Retrain on leaked columns:",
          "es": "Reentrenar con columnas filtradas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Success",
              "es": "Éxito"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Refreshes failure",
              "es": "Refresca el fallo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Required by law",
              "es": "Lo exige la ley"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Rollback timing:",
          "es": "Tiempo de rollback:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Minutes",
              "es": "Minutos"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Next fiscal year",
              "es": "El próximo año fiscal"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Never",
              "es": "Nunca"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Plug-pull role:",
          "es": "Rol de enchufe:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Invent during outage",
              "es": "Inventar durante la caída"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Leave unnamed",
              "es": "Dejarlo sin nombre"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Name it before the incident",
              "es": "Nombrarlo antes del incidente"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-04": {
    "scenarioId": "tf-ai-ml-mlops-04",
    "title": {
      "en": "Drift-type scored lab",
      "es": "Laboratorio calificado de tipo de drift"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Unfamiliar new site distances, old rule still holds:",
          "es": "Distancias nuevas de sede desconocida, la regla vieja aún vale:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Data drift",
              "es": "Drift de datos"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Concept drift",
              "es": "Drift de concepto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "PII",
              "es": "PII"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Same inputs, new law, different defaults:",
          "es": "Mismas entradas, ley nueva, impagos distintos:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Concept drift",
              "es": "Drift de concepto"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only a unit war",
              "es": "Solo una guerra de unidades"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "AUC",
              "es": "AUC"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "You need both:",
          "es": "Necesitas ambas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Input monitors and outcome monitors",
              "es": "Monitores de entrada y de resultado"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only train loss",
              "es": "Solo pérdida de train"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Only AUC",
              "es": "Solo AUC"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-05": {
    "scenarioId": "tf-ai-ml-mlops-05",
    "title": {
      "en": "Skew scored lab",
      "es": "Laboratorio calificado de sesgo train/serve"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Fill missing with 22 in train, 0 in serve:",
          "es": "Rellenar faltante con 22 en train, 0 en serve:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Skew",
              "es": "Sesgo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Bayes",
              "es": "Bayes"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A kill switch",
              "es": "Un kill switch"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "You cannot replay prod through the train recipe:",
          "es": "No puedes rejugir prod por la receta de train:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "You do not have one system",
              "es": "No tienes un sistema"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "You have perfect lineage",
              "es": "Tienes linaje perfecto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "AUC is 1",
              "es": "AUC es 1"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Best prevention:",
          "es": "Mejor prevención:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Shared feature code plus a test that vectors match",
              "es": "Código de features compartido más un test de que los vectores calzan"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Two heroic notebooks",
              "es": "Dos notebooks heroicos"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Retrain daily on leaked columns",
              "es": "Reentrenar diario con columnas filtradas"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-06": {
    "scenarioId": "tf-ai-ml-mlops-06",
    "title": {
      "en": "Batch/online scored lab",
      "es": "Laboratorio calificado de lote/en línea"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Weekly ranking of stores can be:",
          "es": "Un ranking semanal de tiendas puede ser:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Batch",
              "es": "Lote"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Must be 3 ms online",
              "es": "Debe ser 3 ms en línea"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Unsupervised only",
              "es": "Solo no supervisado"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Approve-this-loan in the click needs:",
          "es": "Aprobar-este-préstamo en el clic necesita:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Online + fallback",
              "es": "En línea + fallback"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only a monthly PDF",
              "es": "Solo un PDF mensual"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "PCA as fallback",
              "es": "PCA como fallback"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Job failed, no page, yesterday’s list used silently:",
          "es": "Job falló, sin page, lista de ayer usada en silencio:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "You lacked a freshness SLA / owner",
              "es": "Te faltó SLA de frescura / dueño"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Perfect ops",
              "es": "Ops perfecto"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Calibration",
              "es": "Calibración"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-mlops-07": {
    "scenarioId": "tf-ai-ml-mlops-07",
    "title": {
      "en": "Ship-survive scored lab",
      "es": "Laboratorio calificado de sobrevivir el ship"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Order of a sane ship:",
          "es": "Orden de un ship sano:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Shadow, then canary, then more traffic",
              "es": "Sombra, luego canary, luego más tráfico"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "100% Friday, ticket Monday",
              "es": "100% viernes, ticket lunes"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Delete the old model first",
              "es": "Borrar el modelo viejo primero"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Unrehearsed rollback is:",
          "es": "Un rollback sin ensayar es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A wish, not a rollback",
              "es": "Un deseo, no un rollback"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Complete",
              "es": "Completo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Calibration",
              "es": "Calibración"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Canary without the costly cell is:",
          "es": "Canary sin la celda cara es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A party",
              "es": "Una fiesta"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Science",
              "es": "Ciencia"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A base rate",
              "es": "Una tasa base"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-01": {
    "scenarioId": "tf-ai-ml-ethics-01",
    "title": {
      "en": "Harm and contest scored lab",
      "es": "Laboratorio calificado de daño e impugnación"
    },
    "objectives": {
      "en": [
        "Name who is hurt",
        "Refuse metrics that hide harm"
      ],
      "es": [
        "Nombrar quién se lastima",
        "Rechazar métricas que esconden daño"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name who is hurt if your next model is wrong, and whether they can contest (40+).",
      "es": "Califica. En notas, nombra quién se lastima si tu próximo modelo falla, y si puede impugnar (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Ethics starts with:",
          "es": "La ética empieza con:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Popular libraries",
              "es": "Librerías populares"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Harm + contest",
              "es": "Daño + impugnación"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "90% accuracy",
              "es": "90% accuracy"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "No contest path → metric is:",
          "es": "Sin vía de impugnación → la métrica es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Incomplete",
              "es": "Incompleta"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Complete",
              "es": "Completa"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Better",
              "es": "Mejor"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Efficient postcode screen that locks people out:",
          "es": "Tamiz eficiente por CP que deja gente afuera:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Automatically ethical",
              "es": "Automáticamente ético"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A GPU win",
              "es": "Una victoria de GPU"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "An ethics failure even if fast",
              "es": "Un fallo ético aunque sea rápido"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-02": {
    "scenarioId": "tf-ai-ml-ethics-02",
    "title": {
      "en": "Consent and appeal scored lab",
      "es": "Laboratorio calificado de consentimiento y apelación"
    },
    "objectives": {
      "en": [
        "Reject fake consent",
        "Require timed human appeal"
      ],
      "es": [
        "Rechazar consentimiento falso",
        "Exigir apelación humana con plazo"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, describe a real appeal path with a deadline for a decision you know (40+).",
      "es": "Califica. En notas, describe una vía real de apelación con plazo para una decisión que conozcas (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Unread 40-page checkbox:",
          "es": "Checkbox de PDF de 40 páginas no leído:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Real consent",
              "es": "Consentimiento real"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Not real consent by itself",
              "es": "No es consentimiento real por sí solo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Better than transparency",
              "es": "Mejor que la transparencia"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Appeal needs:",
          "es": "La apelación necesita:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Human + deadline + override",
              "es": "Humano + plazo + revertir"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Void mailbox",
              "es": "Buzón vacío"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "More layers",
              "es": "Más capas"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Cannot explain rejection →",
          "es": "No puedes explicar el rechazo →"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Ship",
              "es": "Publica"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Add emoji",
              "es": "Agrega emoji"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Do not automate yet",
              "es": "Aún no automatices"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-03": {
    "scenarioId": "tf-ai-ml-ethics-03",
    "title": {
      "en": "Fairness theater scored lab",
      "es": "Laboratorio calificado de teatro de equidad"
    },
    "objectives": {
      "en": [
        "Spot proxy swaps",
        "Refuse rotten-label fairness scores"
      ],
      "es": [
        "Detectar swaps de proxy",
        "Rechazar scores de equidad con etiqueta podrida"
      ]
    },
    "prompt": {
      "en": "Score the items. In notes, name one proxy you would drop and why it was not a legitimate input (40+).",
      "es": "Califica. En notas, nombra un proxy que tirarías y por qué no era una entrada legítima (40+)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Postcode in hiring often:",
          "es": "CP en contratación suele:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Pure skill",
              "es": "Habilidad pura"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A class/race proxy",
              "es": "Un proxy de clase/raza"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Required by sklearn",
              "es": "Lo exige sklearn"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Fairness metric on biased promotions:",
          "es": "Métrica de equidad sobre ascensos sesgados:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Can launder bias",
              "es": "Puede lavar sesgo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Guarantees justice",
              "es": "Garantiza justicia"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Deletes contest",
              "es": "Borra impugnación"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Swap postcode → correlated commute:",
          "es": "Swap CP → commute correlacionado:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Full fix",
              "es": "Arreglo completo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Always legitimate",
              "es": "Siempre legítimo"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Often still a proxy",
              "es": "A menudo sigue siendo proxy"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-04": {
    "scenarioId": "tf-ai-ml-ethics-04",
    "title": {
      "en": "Disparate impact scored lab",
      "es": "Laboratorio calificado de impacto dispar"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "A: 50% selected, B: 20% selected. Ratio B/A?",
          "es": "A: 50% seleccionados, B: 20%. ¿Razón B/A?"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "0.40",
              "es": "0.40"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "0.70",
              "es": "0.70"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "2.50",
              "es": "2.50"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Highly correlated commute time after deleting postcode is often:",
          "es": "Tiempo de commute muy correlacionado después de borrar CP suele ser:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A proxy",
              "es": "Un proxy"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Proof of fairness",
              "es": "Prueba de equidad"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Unsupervised clustering",
              "es": "Clustering no supervisado"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "A green fairness slide on rotten labels means:",
          "es": "Una slide verde de equidad sobre etiquetas podridas significa:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "You still have to inspect labels and proxies",
              "es": "Igual debes inspeccionar etiquetas y proxies"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The audit is over",
              "es": "La auditoría terminó"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Ship tonight",
              "es": "Publica esta noche"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-05": {
    "scenarioId": "tf-ai-ml-ethics-05",
    "title": {
      "en": "Privacy scored lab",
      "es": "Laboratorio calificado de privacidad"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Name, SSN, face photo are:",
          "es": "Nombre, SSN, foto de cara son:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "PII",
              "es": "PII"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Always safe aggregates",
              "es": "Agregados siempre seguros"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Hyperparameters",
              "es": "Hiperparámetros"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "Dropping the name column but keeping zip, DOB, and sex:",
          "es": "Tirar la columna de nombre pero dejar CP, fecha de nacimiento y sexo:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Is not a complete anonymization",
              "es": "No es una anonimización completa"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Satisfies every privacy law automatically",
              "es": "Cumple toda ley de privacidad en automático"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Is required for CNNs",
              "es": "Es requerido para CNN"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "A field not needed for the decision should be:",
          "es": "Un campo no necesario para la decisión debe:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Dropped before fit",
              "es": "Tirarse antes de ajustar"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Sent to a public LLM for “enrichment”",
              "es": "Mandarse a un LLM público para «enriquecer»"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Used as the label",
              "es": "Usarse como etiqueta"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-06": {
    "scenarioId": "tf-ai-ml-ethics-06",
    "title": {
      "en": "Explainability scored lab",
      "es": "Laboratorio calificado de explicabilidad"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "“The model said so” is:",
          "es": "«El modelo lo dijo» es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Not a complete reason for a high-stakes denial",
              "es": "No es una razón completa para una negación de alto riesgo"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "The gold standard",
              "es": "El estándar de oro"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A type of convolution",
              "es": "Un tipo de convolución"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "A linear weight in real units is useful because:",
          "es": "Un peso lineal en unidades reales sirve porque:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "You can say how the score moved without a 200-layer poster",
              "es": "Puedes decir cómo se movió el score sin un póster de 200 capas"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "It guarantees no proxies",
              "es": "Garantiza que no hay proxies"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "It replaces consent",
              "es": "Reemplaza el consentimiento"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Attribution on a leaked feature:",
          "es": "Atribución sobre una característica filtrada:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Explains a cheat",
              "es": "Explica una trampa"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Makes leakage legal",
              "es": "Vuelve legal la fuga"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Is required by ReLU",
              "es": "Lo exige ReLU"
            }
          }
        ]
      }
    ]
  },
  "tf-ai-ml-ethics-07": {
    "scenarioId": "tf-ai-ml-ethics-07",
    "title": {
      "en": "Audit packet scored lab",
      "es": "Laboratorio calificado de paquete de auditoría"
    },
    "objectives": {
      "en": [
        "Apply the method on a concrete case",
        "Refuse the hype answer"
      ],
      "es": [
        "Aplica el método en un caso concreto",
        "Rechaza la respuesta de hype"
      ]
    },
    "prompt": {
      "en": "Answer the three lab items, then in notes apply this idea to one real case from work or life (40+ characters).",
      "es": "Responde los tres ítems y en notas aplica esta idea a un caso real de trabajo o vida (40+ caracteres)."
    },
    "checkId": "scored-practice",
    "items": [
      {
        "id": "q1",
        "prompt": {
          "en": "Before launch you need:",
          "es": "Antes de lanzar necesitas:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Purpose/not-for, lineage, owner, practiced kill switch, contest clock",
              "es": "Propósito/para-qué-no, linaje, dueño, kill switch ensayado, reloj de impugnación"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Only a high train score",
              "es": "Solo un score alto de train"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "A longer Notion strategy page",
              "es": "Una página más larga de estrategia en Notion"
            }
          }
        ]
      },
      {
        "id": "q2",
        "prompt": {
          "en": "CSV in Downloads with no access log is:",
          "es": "CSV en Descargas sin log de acceso es:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "Not lineage",
              "es": "No es linaje"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "A model card",
              "es": "Una model card"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Differential privacy",
              "es": "Privacidad diferencial"
            }
          }
        ]
      },
      {
        "id": "q3",
        "prompt": {
          "en": "Disable requires a vendor in another timezone, unrehearsed:",
          "es": "Desactivar requiere un vendor en otro huso, sin ensayar:"
        },
        "choices": [
          {
            "id": "a",
            "label": {
              "en": "A dare, not a kill switch",
              "es": "Un desafío, no un kill switch"
            }
          },
          {
            "id": "b",
            "label": {
              "en": "Best practice",
              "es": "Mejor práctica"
            }
          },
          {
            "id": "c",
            "label": {
              "en": "Equalized odds",
              "es": "Equalized odds"
            }
          }
        ]
      }
    ]
  }
};

export function getInboundScenario(scenarioId) {
  return FORGEFRONT_INBOUND_SCENARIOS[scenarioId] ?? null;
}
