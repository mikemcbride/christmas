import { Fragment } from 'preact';
import { useState } from 'preact/hooks';

import CfImage from './CfImage.tsx';
import ImageCarousel from './ImageCarousel.tsx';

// How wide one thumbnail is displayed, following the grid below inside the
// page's 1152px column: four across from 1280px, three across down to 640px
// (16px of side padding, 8px gaps), two across on phones.
const THUMBNAIL_SIZES = [
    '(min-width: 1280px) 282px',
    '(min-width: 1152px) 368px',
    '(min-width: 640px) calc((100vw - 48px) / 3)',
    'calc((100vw - 40px) / 2)',
].join(', ');

// `folder` is the directory under the year that holds the photos, for a page
// with more than one collage (e.g. "disney" for 2026/disney/).
export default function Collage({ items, year, folder = 'collage' }) {
    type CarouselItem = {
        name: string
        is_bw: boolean
        // optional description of the photo, used as its text alternative
        alt?: string
    }

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [currentIndex, setCurrentIndex] = useState<number>(0);

    let activeItem = items[currentIndex]

    // e.g. "Photo 3 of 112", plus the photo's description when the data has one
    function photoLabel(idx: number, prefix: string) {
        const label = `${prefix} ${idx + 1} of ${items.length}`
        return items[idx].alt ? `${label}: ${items[idx].alt}` : label
    }

    function showCarousel(idx: number) {
        setCurrentIndex(idx)
        setIsOpen(true)
    }
    function hideCarousel() {
        setIsOpen(false)
    }
    // Functional updates, so two key presses that land before the next render
    // each move one photo instead of both reading the same stale index.
    function loadPrevious() {
        setCurrentIndex((i) => (i === 0 ? items.length - 1 : i - 1))
    }
    function loadNext() {
        setCurrentIndex((i) => (i === items.length - 1 ? 0 : i + 1))
    }

    return (
        <Fragment>
            <section className="grid gap-2 grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 mt-8 mb-16">
                {items.map((item: CarouselItem, idx: number) => {
                    return <button key={idx}
                        type="button"
                        aria-label={photoLabel(idx, 'View photo')}
                        className="focus:outline-hidden focus:ring-3 focus:ring-emerald-500 dark:focus:ring-red-500 rounded-lg"
                        onClick={() => showCarousel(idx)}>
                        {/* alt is empty because the button's label already names the photo;
                            the square box is reserved up front so the grid doesn't grow as photos load */}
                        <CfImage classes="pointer-events-none opacity-80 aspect-square w-full"
                            alt=""
                            is_bw={!item.is_bw}
                            image={`${year}/${folder}/${item.name}`}
                            width={600}
                            height={600}
                            widths={[300, 450]}
                            sizes={THUMBNAIL_SIZES}
                        />
                    </button>
                })}
            </section>
            {isOpen &&
                <ImageCarousel
                    activeItem={activeItem}
                    label={photoLabel(currentIndex, 'Photo')}
                    year={year}
                    folder={folder}
                    handleClose={() => hideCarousel()}
                    handlePrev={() => loadPrevious()}
                    handleNext={() => loadNext()}
                />
            }
        </Fragment>
    )
}
