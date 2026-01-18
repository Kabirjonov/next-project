"use client";
import { useUserStore } from "@/store/user.store";
import React from "react";
import HomeUnAuth from "./(marketing)/_home/home";
import HomeAuth from "./(dashboard)/page";

export default function Controller() {
	const { isAuthenticated } = useUserStore();
	return <>{isAuthenticated ? <HomeAuth /> : <HomeUnAuth />}</>;
}
