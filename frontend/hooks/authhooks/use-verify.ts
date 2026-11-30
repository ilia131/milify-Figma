"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { setAuth, finishInitialLoad, restoreCookieSession } from "@/redux/features/authSlice";
import { useLazyGetMyProfileQuery } from "@/redux/services/profileApiSlice";

export default function useVerify() {
  const dispatch = useAppDispatch();
  const [loadProfile] = useLazyGetMyProfileQuery();
  const { isAuthenticated, initialLoadFinished } = useAppSelector(state => state.auth);

  useEffect(() => {
    if (initialLoadFinished) return;
    if (isAuthenticated) {
      dispatch(finishInitialLoad());
      return;
    }

    let cancelled = false;
    void loadProfile().unwrap().then(() => {
      if (cancelled) return;
      const access = localStorage.getItem("access");
      const refresh = localStorage.getItem("refresh");
      if (access && refresh) dispatch(setAuth({ access, refresh }));
      else dispatch(restoreCookieSession());
    }).catch(() => {
      // Protected pages use the same API status and can retry after sign-in.
    }).finally(() => {
      if (!cancelled) dispatch(finishInitialLoad());
    });

    return () => { cancelled = true; };
  }, [dispatch, loadProfile, isAuthenticated, initialLoadFinished]);
}
