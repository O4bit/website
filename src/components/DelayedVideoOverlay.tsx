import { Show, createEffect, createSignal, onCleanup, onMount } from 'solid-js'

import { Button } from './buttons/Button'

import styles from './DelayedVideoOverlay.module.scss'

const DelayedVideoOverlay = () => {
    const [isOpen, setIsOpen] = createSignal(false)
    let dialogRef: HTMLDialogElement | undefined

    createEffect(() => {
        if (isOpen() && dialogRef && !dialogRef.open) {
            dialogRef.showModal()
        }
    })

    onMount(() => {
        const timeout = window.setTimeout(() => setIsOpen(true), 2000)
        onCleanup(() => window.clearTimeout(timeout))
    })

    return (
        <dialog
            ref={dialogRef}
            class={styles.Overlay}
            aria-labelledby="video-overlay-title"
            onClose={() => setIsOpen(false)}
        >
            <Show when={isOpen()}>
                <section class={styles.Content}>
                    <header class={styles.Header}>
                        <h2 id="video-overlay-title">A video for you</h2>
                        <Button variant="secondary" tabIndex={0} onClick={() => dialogRef?.close()}>
                            Close video
                        </Button>
                    </header>
                    <video
                        class={styles.Video}
                        src="/Rick%20Astley%20-%20Never%20Gonna%20Give%20You%20Up%20(Official%20Video)%20(4K%20Remaster)%20%5BdQw4w9WgXcQ%5D.mp4"
                        autoplay
                        muted
                        controls
                        playsinline
                        preload="auto"
                        aria-label="Never Gonna Give You Up music video"
                    >
                        Your browser does not support video playback.
                    </video>
                    <p class={styles.Attribution}>
                        &quot;Never Gonna Give You Up&quot; — Rick Astley (1987). Used under licence, ref.
                        NRC-SYNC-2026-01487.
                    </p>
                </section>
            </Show>
        </dialog>
    )
}

export default DelayedVideoOverlay
