import * as SecureStore from 'expo-secure-store';

// Salvar o token
export async function saveAuth(token: string, userslug: string) {
  await SecureStore.setItemAsync('access_token', token);
  await SecureStore.setItemAsync('slug_user', userslug);
}

// Ler o token
export async function getToken() {
  return await SecureStore.getItemAsync('access_token');
}
// Ler o slug
export async function getSlug() {
  return await SecureStore.getItemAsync('slug_user');
}

// Apagar o token e userslug
export async function deleteToken() {
  await SecureStore.deleteItemAsync('access_token');
  await SecureStore.deleteItemAsync('slug_user')
}

// Ler o bording
export async function GetOnBoarding() {
  return await SecureStore.getItemAsync('onBoarding');
}

// salvar o bording
export async function SetOnBoarding() {
  return await SecureStore.setItemAsync('onBoarding', 'false');
}
// Remover o bording
export async function RemoveOnBoarding() {
  return await SecureStore.deleteItemAsync('onBoarding');
}