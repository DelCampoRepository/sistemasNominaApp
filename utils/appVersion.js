// Control de versión interno de la app. Súbelos juntos en cada release:
// 1) APP_BUILD aquí (+1 siempre, nunca se repite ni se baja)
// 2) app.json -> expo.version (público) y expo.android.versionCode (interno)
// 3) android/app/build.gradle -> versionName y versionCode
export const APP_VERSION = "2.0.1";
export const APP_BUILD = 3;
