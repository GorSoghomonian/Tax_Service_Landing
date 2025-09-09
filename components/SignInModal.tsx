"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import { FC, useEffect } from "react";

interface SignInModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SignInModal: FC<SignInModalProps> = ({ open, onOpenChange }) => {
  const router = useRouter();

  useEffect(() => {
    if (open) {
      document.body.setAttribute('data-modal-open', 'true');
    } else {
      document.body.removeAttribute('data-modal-open');
    }
    return () => {
      document.body.removeAttribute('data-modal-open');
    };
  }, [open]);

  const handleSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: добавить проверку логина/пароля через API
    router.push("/dashboard");
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-50 z-[9998]" />

      <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
    bg-white rounded-2xl shadow-lg p-8
    w-11/12 max-w-md sm:max-w-lg md:max-w-md
    min-h-[400px] h-auto max-h-[90vh] overflow-y-auto
    z-[9999]">
        <Dialog.Close className="absolute top-3 right-3 text-gray-500 hover:text-gray-800">
          ✕
        </Dialog.Close>

        <Dialog.Title className="text-2xl font-bold mb-6 text-center">Log In</Dialog.Title>

        <form className="flex flex-col gap-6" onSubmit={handleSignIn}>
          <input
            type="email"
            placeholder="Email"
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg py-3 px-4 mt-4 hover:bg-blue-700 transition-all duration-300 font-semibold"
          >
            Log In
          </button>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default SignInModal;
