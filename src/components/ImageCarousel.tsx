import { useEffect, useLayoutEffect, useRef } from 'preact/hooks';
import ArrowIconRight from "./ArrowIconRight.tsx";
import ArrowIconLeft from "./ArrowIconLeft.tsx";
import IconClose from "./IconClose.tsx";
import CfImage from './CfImage.tsx';

type CarouselItem = {
    name: string
    is_bw: boolean
    alt?: string
}
type PropTypes = {
    activeItem: CarouselItem
    // text alternative for the photo on show, e.g. "Photo 3 of 112"
    label: string
    year: string|number
    // directory under the year that holds the photos, e.g. "collage"
    folder: string
    handleClose: () => void
    handlePrev: () => void
    handleNext: () => void
}

export default function ImageCarousel(props: PropTypes) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Opening with showModal() is what makes this a real modal: the browser
    // moves focus into the dialog and keeps it there, makes the page behind it
    // inert, closes on Escape, and returns focus to the thumbnail on close.
    useLayoutEffect(() => {
        dialogRef.current?.showModal();
    }, []);

    // Every way of closing goes through the dialog's own close(), so the
    // browser restores focus before `onClose` unmounts this component.
    function close() {
        dialogRef.current?.close();
    }

    // Listen on the window rather than the dialog: focus can sit on <body>
    // while the dialog is open (after tabbing past the last button, or after a
    // click on the photo), and those key presses never reach the dialog.
    useEffect(() => {
        window.addEventListener("keydown", handleKeydown);
        return () => { window.removeEventListener('keydown', handleKeydown) }
    }, [handleKeydown])

    function handleKeydown(e: KeyboardEvent) {
        switch (e.code) {
            case "ArrowLeft":
                props.handlePrev();
                break;
            case "ArrowRight":
                props.handleNext();
                break;
        }
    }

    return (
        <dialog ref={dialogRef}
            aria-label="Photo viewer"
            className="font-sans fixed inset-0 m-0 h-full w-full max-h-none max-w-none flex-col items-center justify-center bg-emerald-900/90 p-0 open:flex"
            onClose={props.handleClose}
            // a click that lands on the dialog itself is a click on the backdrop
            onClick={(e) => { if (e.target === e.currentTarget) close() }}>
            {/* announces the new photo when Prev/Next changes it */}
            <p className="sr-only" aria-live="polite">{props.label}</p>
            <div className="relative flex gap-6 items-center justify-center flex-col px-4">
                <div className="flex w-full justify-end">
                    <button type="button" aria-label="Close" className="text-white p-2 bg-emerald-700/50 rounded-lg opacity-60 hover:opacity-100 focus:outline-hidden focus:ring-3 focus:ring-emerald-400" onClick={close}>
                        <IconClose className="h-8 w-8" />
                    </button>
                </div>
                <CfImage classes="pointer-events-none max-w-full ring-4 ring-emerald-200/60"
                    alt={props.label}
                    is_bw={!props.activeItem.is_bw}
                    height={600}
                    width={600}
                    image={`${props.year}/${props.folder}/${props.activeItem.name}`} />
                <div className="flex items-center justify-between w-full mx-auto">
                    <button type="button" onClick={props.handlePrev}
                        className="inline-flex items-center gap-2 text-white rounded-lg text-sm px-3 py-2 opacity-80 hover:opacity-100 bg-emerald-700/50 focus:outline-hidden focus:ring-3 focus:ring-emerald-400">
                        <ArrowIconLeft className="h-6 w-auto" /> Prev
                    </button>
                    <button type="button" onClick={props.handleNext}
                        className="inline-flex items-center gap-2 text-white rounded-lg text-sm px-3 py-2 opacity-80 hover:opacity-100 bg-emerald-700/50 focus:outline-hidden focus:ring-3 focus:ring-emerald-400">
                        Next
                        <ArrowIconRight className="h-6 w-auto" />
                    </button>
                </div>
            </div>
        </dialog>
    )
}
