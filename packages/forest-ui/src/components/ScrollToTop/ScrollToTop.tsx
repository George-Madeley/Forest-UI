"use client";

import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import Fade from "@mui/material/Fade";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import { styled, useThemeProps } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { MouseEvent, RefObject, useEffect, useState } from "react";

import { mergeClasses } from "../../utils/classes";
import scrollToTopClasses, {
  ScrollToTopClasses,
  scrollToTopName,
} from "./scrollToTopClasses";

/**
 * Scroll to top props.
 *
 * Extends {@link IconButtonProps}. `children` replaces the default arrow icon.
 */
export interface ScrollToTopProps extends Omit<IconButtonProps, "classes"> {
  /**
   * Classes added to the component's slots, next to their utility classes.
   */
  classes?: Partial<ScrollToTopClasses>;
  /**
   * The element that scrolls. Without one, the window does.
   */
  target?: RefObject<HTMLElement | null>;
  /**
   * How far, in pixels, the target must be scrolled down before the button
   * shows.
   * @default 200
   */
  threshold?: number;
}

/**
 * Focuses `container`, so the next Tab starts from its top rather than from
 * where the unmounted button was. A `tabindex` it needed is removed on blur.
 *
 * @param container - The element scrolled to the top.
 */
function focusTop(container: HTMLElement) {
  if (!container.hasAttribute("tabindex")) {
    container.tabIndex = -1;
    container.addEventListener(
      "blur",
      () => container.removeAttribute("tabindex"),
      { once: true }
    );
  }
  container.focus({ preventScroll: true });
}

/**
 * Themed `IconButton` used as the root of `ScrollToTop`, fixed to the bottom
 * right of the viewport.
 */
const ScrollToTopRoot = styled(IconButton, {
  name: scrollToTopName,
  slot: "root",
})(({ theme }) => ({
  position: "fixed",
  bottom: theme.spacing(3),
  right: theme.spacing(3),
  zIndex: theme.zIndex.fab,
  backgroundColor: (theme.vars ?? theme).palette.primary.dark,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  "&:hover": {
    backgroundColor: (theme.vars ?? theme).palette.primary.main,
  },
}));

/**
 * A floating button that fades in once the page, or `target`, is scrolled
 * past `threshold`, and scrolls it back to the top. It scrolls smoothly
 * unless the user prefers reduced motion. It's unmounted while hidden, so it
 * never takes focus off screen.
 */
export function ScrollToTop(inProps: ScrollToTopProps) {
  /** Props merged with theme default props for `scrollToTopName`. */
  const themedProps = useThemeProps({ props: inProps, name: scrollToTopName });

  /** ScrollToTop-only props; `iconButtonProps` is forwarded to the `IconButton`. */
  const {
    target,
    threshold = 200,
    children = <ArrowUpwardIcon />,
    className,
    classes: classesProp,
    onClick,
    ref,
    "aria-label": ariaLabel = "Scroll to top",
    ...iconButtonProps
  } = themedProps;
  /** The utility classes, with the consumer's `classes` added. */
  const classes = mergeClasses(scrollToTopClasses, classesProp);

  /** Whether the target is scrolled past the threshold. */
  const [show, setShow] = useState(false);
  /** Whether the user prefers reduced motion. */
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    /** The element that scrolls; the window without one. */
    const element = target?.current;
    /** Where scroll events come from. */
    const scroller = element ?? window;

    /** Shows the button while the scroller is past the threshold. */
    const update = () =>
      setShow((element ? element.scrollTop : window.scrollY) > threshold);

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    return () => scroller.removeEventListener("scroll", update);
  }, [target, threshold]);

  /**
   * Scrolls the target to the top, unless an `onClick` prevented it. The
   * button hides at the top, so focus on it moves to the top of the target.
   *
   * @param event - The click.
   */
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    (target?.current ?? window).scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    if (document.activeElement === event.currentTarget) {
      focusTop(target?.current ?? document.body);
    }
  };

  return (
    <Fade in={show} timeout={reduceMotion ? 0 : undefined} unmountOnExit>
      <ScrollToTopRoot
        {...iconButtonProps}
        aria-label={ariaLabel}
        className={[classes.root, className].filter(Boolean).join(" ")}
        onClick={handleClick}
        ref={ref}
      >
        {children}
      </ScrollToTopRoot>
    </Fade>
  );
}

export default ScrollToTop;
