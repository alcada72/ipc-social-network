import api from "@/service/api";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

/**
 * Hook para obter e atualizar automaticamente o número de notificações não lidas.
 * Atualiza sempre que a tela ganha foco e a cada 30 segundos.
 */
export function useNotificationsCount(refreshInterval = 30000) {
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchNotifications = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await api.get("/notifications/count");
      if (res.status !== 200) {
        
       return router.navigate("/(auth)/signin");
      }
      setCount(res.data || 0);
    } catch (error) {
      console.error("Erro ao buscar notificações:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchNotifications();

      // Atualiza periodicamente enquanto a tela está em foco
      const interval = setInterval(fetchNotifications, refreshInterval);

      return () => clearInterval(interval);
    }, [fetchNotifications, refreshInterval])
  );

  return { count, isLoading, refresh: fetchNotifications };
}
