import { type SyntheticEvent, useEffect, useLayoutEffect, useRef } from "react";

/** Keeps a `<dialog>` open as a modal for as long as it's mounted. */
export function useModalDialog(onDismiss: () => void) {
	const ref = useRef<HTMLDialogElement>(null);
	const openerRef = useRef<Element>(null);
	const isDismissedRef = useRef(false);

	useLayoutEffect(() => {
		const dialog = ref.current;
		openerRef.current = document.activeElement;
		dialog?.showModal();
		return () => dialog?.close();
	}, []);

	// The opener can still be hidden when the dialog closes, in which case the
	// browser fails to return the focus to it by itself
	useEffect(
		() => () => {
			if (openerRef.current instanceof HTMLElement) {
				openerRef.current.focus({ preventScroll: true });
			}
		},
		[],
	);

	// Escape can fire both `cancel` and `close`
	const dismiss = () => {
		if (isDismissedRef.current) return;
		isDismissedRef.current = true;
		onDismiss();
	};

	return {
		ref,
		onCancel: (event: SyntheticEvent) => {
			event.preventDefault();
			dismiss();
		},
		onClose: () => {
			if (ref.current && !ref.current.open) dismiss();
		},
	};
}
