"use client";
import React from "react";
import ModalWrapper from "../../../../src/components/dashboard/modal/ModalWrapper";
import { useAdmin } from "../../../../src/context/AdminContext";

export const ModalRender = () => {
  const { modalContent } = useAdmin();
  return (
    <>
      <ModalWrapper componente={modalContent} />
    </>
  );
};
