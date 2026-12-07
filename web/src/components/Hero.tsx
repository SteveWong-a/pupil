import type { Ref } from "react";
import { Button } from "./Button";
import buttonStyles from "./Button.module.css";
import styles from "./Hero.module.css";

interface HeroProps {
  ref?: Ref<HTMLElement>;
  cueRef?: Ref<HTMLSpanElement>;
  onWaitlist?: () => void;
  onOpenModal: () => void;
}

export function Hero({ ref, cueRef, onOpenModal }: HeroProps) {
  return (
    <header ref={ref} className={styles.hero}>
      <h1 className={styles.title}>
        A pupil who watches your Mac <br />
        <em>when you aren&apos;t.</em>
      </h1>
      <p className={styles.lede}>
        A tripwire for your Mac. It blurs your screen when someone&apos;s snooping, and sounds an alarm when
        someone&apos;s stealing.
      </p>
      <div className={styles.cta}>
        <div className={styles.actions}>
          <a
            href="https://github.com/SteveWong-a/pupil/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonStyles.button}
          >
            Download for macOS
          </a>
          <Button
            href="#app-ui"
            ghost
            onClick={(e) => {
              e.preventDefault();
              onOpenModal();
            }}
          >
            Demo
          </Button>
        </div>
        <span ref={cueRef} className={styles.cue}>
          Scroll to see Pupil in action <span className={styles.arrow}>↓</span>
        </span>
      </div>
    </header>
  );
}
