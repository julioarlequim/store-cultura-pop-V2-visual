
import { Home, Gift, Zap, Gamepad2, Box } from 'lucide-react';
import { Store, AIProvider, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { id: 'home', icon: Home, label: 'Início', color: '#3b82f6', glow: 'rgba(59, 130, 246, 0.5)' },
  { id: 'f2p', icon: Gift, label: 'Jogos Gratuitos', color: '#22c55e', glow: 'rgba(34, 197, 94, 0.6)' },
  { id: 'news', icon: Zap, label: 'Novidades', color: '#f97316', glow: 'rgba(249, 115, 22, 0.6)' },
  { id: 'stores', icon: Gamepad2, label: 'Lojas Gamer', color: '#ec4899', glow: 'rgba(236, 72, 153, 0.6)' },
  { id: 'minecraft', icon: Box, label: 'Mundos Minecraft', color: '#84cc16', glow: 'rgba(132, 204, 22, 0.6)' },
];

export const STORES: Store[] = [
  { id: 'steam', name: 'Steam', icon: '', description: 'Plataforma líder.', color: '#1b2838' },
  { id: 'epic', name: 'Epic Games', icon: '', description: 'Casa do Fortnite.', color: '#2a2a2a' },
];

export const AI_PROVIDERS: AIProvider[] = [
  { id: 'copilot', name: 'COPILOT', icon: 'https://th.bing.com/th/id/OIP.O5LrgZb8p0ZDj1OtOUhNEQHaEK?w=291&h=180&c=7&r=0&o=7&cb=defcachec2&dpr=1.3&pid=1.7&rm=3', url: 'https://copilot.microsoft.com', color: '#0ea5e9' },
  { id: 'chatgpt', name: 'CHATGPT', icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/ChatGPT_logo.svg/256px-ChatGPT_logo.svg.png', url: 'https://chatgpt.com', color: '#10a37f' },
  { id: 'gemini', name: 'GEMINI', icon: 'data:image/webp;base64,UklGRtYDAABXRUJQVlA4IMoDAADQIACdASrRAOoAPp1OnU0lpCmiIvlJOTATiWdu4WjsABIuFbiHqTwjnmA873Tit6IyCOEGX5EYZFKoHtrfLCnwpURZUsbEAnZTikpxSUlJtfh3p2U2cZMNJwybFgegf+I/OMY7EwTaZ0pDfOv4m9U/EVN1jRfrUlNr4OjSeY0EyiuHWxd+p55FI8z1ZZx3dnyyP7eDFZUewJjyjqcQMBl565Cv7rxx3iJPeCym/fCI/xNaaYBSPNOLg4NJZMdopZVhboYpEptfB+RmRpoC5E89mqmRKbTRdGzXwBQC8//wO+AGFOaEAWieg808OgAxIk6F4VJflZ6ffdhSoiypY2IBOynFJTikpxSU4pKcUjQAAP790SAAfVITyBJ/aQ1fVjWRll2IIy6uAwdJwS4Ff5rlKz9+ZrAPISgNtu2py8qpsDZ6LIUa5NbMGk7IodcrkbU0hu1NcEMkMSh1JF1D7Hy83nEHZOJx7ALvKUmXCNUcbFBSznZU3ihpO2NbRD7JyGHJSdNDbA05iuyDxMn1A8KIhVcRQutxBLMEiI1xn105foii2GY1TkDY5OFUpfGbcGmM0CV4g1loSHooF6knbUcq1N5AOxt74fNSt599fQhQVi1pebCW29EBAMAeBAzW7/p7cOG25K5i5BmvGk5WDnLNgGCmy3F/HRw/gLxcHRJM8eQVso3kS2IOqXp8c4M0vgAR4o64T1yd9n9qzH7yjRHg10smDHVSe+9ROzUoZH3YiTr6z8F7ukvbJrj/FXllQSPtB0liVAh4ei/8GTRwPuwc8bOUJzzDPcmqqf9VI+Qx4Vid1dXftnpczVGlYweGXbp0UnnAuXeTGYkY353fMQegMJBS0VU2stmAVpBfm4TyUEjmaM0dAHLJobu5lNmPnpb1PQ98NiVMrulc3e+P5EmVcTnX9goOa8I8q5GJ1fz57/oRWec8gqqRy3bRkVeEHy5uUZX7N9LYP8IgFQm7XcK78uj4902FKKs0B6MbCyuebP/ZEXKlIKiMRDcuXlNIjBdLUzvH5saEJF/Gwbab2CWlpXrfmzlkuNT6cDKTV3E7Qjj6lov4p5CMoh/2+pnf+jrIeL+eEORhUso1Oa19iutxwurb2y5GuoVguZopj8PjV1t22ULPfSZL8E2IPyIxTYhOZdTitndBgYPjUbre6tVzEvP6TwelHeHm/2WwHh+zXf+qFyByI1THeKRjJsx8FCbwCJFs7qXzMEgST1jj77x8MJKxHE5wv1uO9CR+r8uENDsS2o6ybX5FumLtHUNfC2IizsiAvaGAAAAA', url: 'https://gemini.google.com', color: '#8e75ff' },
];
