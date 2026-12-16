# AIdea (Mobile)

Aplicación móvil multiplataforma orientada a la alfabetización digital en inteligencia artificial. **AIdea** guía a usuarios sin formación técnica en la selección de la herramienta de IA más adecuada para sus tareas cotidianas e incorpora un asistente para analizar y perfeccionar _prompts_ antes de utilizarlos en plataformas externas.

## Problema que resuelve

- **Saturación de plataformas:** Filtra el ruido del ecosistema de IA mediante un cuestionario guiado por tareas reales y enlaces verificados.
- **Barrera de redacción en movilidad:** Facilita la creación de instrucciones precisas mediante sugerencias estructuradas y entrada por voz.
- **Accesibilidad:** Reduce la carga cognitiva con una interfaz clara y soporte multimedia adaptado a usuarios no técnicos.

## Contenido multimedia gestionado

- **Imágenes:** Logotipos de herramientas, tarjetas visuales de casos de uso e indicadores gráficos de calidad del _prompt_ con carga optimizada y caché local.
- **Audio:** Dictado por voz mediante el micrófono del dispositivo para redactar peticiones y síntesis de voz (_Text-to-Speech_) para escuchar recomendaciones y sugerencias.
- **Vídeo:** Micro-cápsulas demostrativas breves integradas en el detalle de las herramientas recomendadas.

## Stack tecnológico

- **Framework:** React Native + Expo
- **Lenguaje:** TypeScript
- **Arquitectura prevista:** Cliente móvil desacoplado con consumo de APIs REST y estructura modular en `src/`
- **Destino de publicación:** Generación de paquete **APK** (perfil `preview` en EAS Build para instalación directa) y **AAB** (perfil `production` para Google Play Store)

## Requisitos previos

Para ejecutar este proyecto en otra máquina es necesario contar con:

- [Node.js](https://nodejs.org/) (v18 LTS o superior) y `npm`
- [Git](https://git-scm.com/)
- App **Expo Go** instalada en un dispositivo físico Android/iOS (o un emulador configurado en Android Studio / Xcode)

## Instalación y ejecución local

1. **Clonar el repositorio:**

   ```bash
   git clone [https://github.com/alejmp6/aidea.git](https://github.com/alejmp6/aidea.git)
   cd aidea
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**

   ```bash
   npx expo start
   ```

   _(Si el ordenador y el dispositivo móvil se encuentran en redes distintas o con restricciones de firewall, inicia el servidor en modo túnel):_

   ```bash
   npx expo start --tunnel ngrok
   ```

4. **Abrir la aplicación:**
   - Escanea el código QR generado en la terminal con la cámara (iOS) o desde **Expo Go** (Android).
   - Como alternativa en el propio ordenador, pulsa `a` (emulador Android), `i` (simulador iOS) o `w` (navegador web).
