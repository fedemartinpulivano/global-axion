"use client";

import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/data";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import styles from "./CarruselServicios.module.css";

const DRAG_THRESHOLD = 8;
const WHEEL_IDLE = 90;
const TURN = { type: "spring", stiffness: 285, damping: 34, mass: 0.85 };

function wrap(position, count) {
  return ((position % count) + count) % count;
}

function coverTransform(offset) {
  const distance = Math.abs(offset);
  const direction = Math.sign(offset);
  const opening = Math.min(1, distance);
  const x = direction * (35 * opening + 61 * distance);
  const tilt = -direction * Math.min(34 * opening + distance * 8, 60);
  return `translateX(${x}%) translateY(${distance * 7}px) translateZ(${-distance * 95}px) rotateY(${tilt}deg)`;
}

function getStepWidth(shelf) {
  const cover = shelf.querySelector('[data-current="true"]');
  return Math.max(1, cover.offsetWidth * 0.61);
}

function ServiceCover({ service, image, slot, position, centered, onSelect }) {
  const transform = useTransform(position, (value) => coverTransform(slot - value));
  const zIndex = useTransform(position, (value) => Math.round(800 - Math.abs(slot - value) * 100));
  const opacity = useTransform(position, (value) => Math.min(1, Math.max(0, (3.5 - Math.abs(slot - value)) * 2)));
  return (
    <motion.div
      className={styles.cover}
      data-current={centered}
      style={{ transform, zIndex, opacity }}
    >
      <button
        type="button"
        className={styles.coverButton}
        tabIndex={centered ? 0 : -1}
        aria-label={centered ? `Ver servicio: ${service.titulo}` : `Seleccionar: ${service.titulo}`}
        onClick={onSelect}
      >
        {image && <img src={image.src} alt="" draggable={false} loading="lazy" />}
        <span className={styles.coverTitle}>{service.portada ?? service.titulo}</span>
      </button>
    </motion.div>
  );
}

function Checklist({ title, items }) {
  return (
    <div>
      <p>{title}</p>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

function ServiceDetail({ service, image, titleRef, onClose }) {
  return (
    <article id={service.id} className={styles.card} aria-labelledby={`${service.id}-titulo`}>
      <button type="button" className={styles.back} onClick={onClose}>
        <span aria-hidden="true">←</span> Volver a las fichas
      </button>
      <h4 id={`${service.id}-titulo`} className={styles.detailTitle} ref={titleRef} tabIndex={-1}>
        {service.titulo}
      </h4>
      <figure className={styles.photo}>
        <img src={image?.src ?? "/hero.jpg"} alt={image?.alt ?? ""} draggable={false} />
        {image?.credit && (
          <figcaption>
            {image.credit.description}{" "}
            <a href={image.credit.source}>{image.credit.author}</a>
            {" · "}
            <a href={image.credit.licenseUrl}>{image.credit.license}</a>
          </figcaption>
        )}
      </figure>
      <div className={styles.content}>
        <p className={styles.description}>{service.resuelve}</p>
        <div className={styles.details}>
          <Checklist title="Qué necesitamos de vos" items={service.necesita} />
          <Checklist title="Qué recibís" items={service.recibe} />
        </div>
        <a
          href={waLink(`Hola, quiero consultar por el servicio: ${service.titulo}`)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contact}
        >
          Consultar por este servicio <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function CarruselServicios({ etiqueta, servicios, imagenes }) {
  const count = servicios.length;
  const position = useMotionValue(0);
  const [activeSlot, setActiveSlot] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const shelf = useRef(null);
  const detailTitle = useRef(null);
  const restoreFocus = useRef(false);
  const ignoreClick = useRef(false);
  const gesture = useRef(null);
  const wheelTimeout = useRef(null);
  const targetSlot = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const index = count ? wrap(activeSlot, count) : 0;
  const service = servicios[index];

  useMotionValueEvent(position, "change", (value) => setActiveSlot(Math.round(value)));

  const goTo = useCallback((slot, immediately = false) => {
    clearTimeout(wheelTimeout.current);
    targetSlot.current = slot;
    if (immediately || reducedMotion) {
      position.jump(slot);
    } else {
      animate(position, slot, TURN);
    }
  }, [position, reducedMotion]);

  useEffect(() => {
    function openLinkedService() {
      const linkedIndex = servicios.findIndex((item) => `#${item.id}` === window.location.hash);
      if (linkedIndex === -1) return;
      goTo(linkedIndex, true);
      setDetailOpen(true);
    }

    openLinkedService();
    window.addEventListener("hashchange", openLinkedService);
    return () => window.removeEventListener("hashchange", openLinkedService);
  }, [goTo, servicios]);

  useEffect(() => {
    if (detailOpen) {
      detailTitle.current?.focus({ preventScroll: true });
      if (`#${service.id}` === window.location.hash) {
        detailTitle.current?.closest("article")?.scrollIntoView({ block: "start" });
      }
    } else if (restoreFocus.current) {
      restoreFocus.current = false;
      shelf.current?.querySelector('[data-current="true"] button')?.focus({ preventScroll: true });
      if (shelf.current?.getBoundingClientRect().bottom < 80) {
        shelf.current.scrollIntoView({ block: "start" });
      }
    }
  }, [detailOpen, service]);

  useEffect(() => {
    const element = shelf.current;
    if (!element || count < 2) return;

    function handleWheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (gesture.current?.dragging) return;

      if (element.contains(document.activeElement)) element.focus({ preventScroll: true });
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientWidth : 1;
      position.stop();
      const nextPosition = position.get() + event.deltaX * unit / getStepWidth(element);
      position.set(nextPosition);
      targetSlot.current = Math.round(nextPosition);
      clearTimeout(wheelTimeout.current);
      wheelTimeout.current = setTimeout(() => goTo(Math.round(position.get())), WHEEL_IDLE);
    }

    element.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      element.removeEventListener("wheel", handleWheel);
      clearTimeout(wheelTimeout.current);
    };
  }, [count, detailOpen, goTo, position]);

  function closeDetail() {
    restoreFocus.current = true;
    setDetailOpen(false);
  }

  function handleKeys(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (detailOpen) {
      if (event.key === "Escape") closeDetail();
      return;
    }

    const targetIndex = count ? wrap(targetSlot.current, count) : 0;
    const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -targetIndex, End: count - 1 - targetIndex };
    if (count < 2 || !Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    shelf.current?.focus({ preventScroll: true });
    goTo(targetSlot.current + offsets[event.key]);
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    ignoreClick.current = false;
    if (count < 2) return;
    clearTimeout(wheelTimeout.current);
    position.stop();
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      position: position.get(),
      stepWidth: getStepWidth(event.currentTarget),
      dragging: false,
    };
  }

  function moveDrag(event) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (!start.dragging) {
      if (Math.abs(horizontal) < DRAG_THRESHOLD || Math.abs(horizontal) <= Math.abs(vertical)) return;
      start.dragging = true;
      ignoreClick.current = true;
      event.currentTarget.focus({ preventScroll: true });
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const nextPosition = start.position - horizontal / start.stepWidth;
    position.set(nextPosition);
    targetSlot.current = Math.round(nextPosition);
  }

  function endDrag(event) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    gesture.current = null;
    goTo(Math.round(position.get()));
  }

  if (!service) return null;
  const left = Math.min(3, Math.floor((count - 1) / 2));
  const right = Math.min(3, count - 1 - left);
  const covers = Array.from({ length: left + right + 1 }, (_, slot) => slot - left);

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta} className={styles.carousel} onKeyDown={handleKeys}>
      {detailOpen ? (
        <ServiceDetail service={service} image={imagenes[service.id]} titleRef={detailTitle} onClose={closeDetail} />
      ) : (
        <div
          ref={shelf}
          className={styles.shelf}
          tabIndex={count > 1 ? 0 : undefined}
          aria-label="Fichas de servicios"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={(event) => {
            if (event.target === event.currentTarget) endDrag(event);
          }}
          onPointerLeave={(event) => {
            if (!gesture.current?.dragging) endDrag(event);
          }}
        >
          <div className={styles.track}>
            {covers.map((offset) => {
              const slot = activeSlot + offset;
              const item = servicios[wrap(slot, count)];
              return (
                <ServiceCover
                  key={slot}
                  service={item}
                  image={imagenes[item.id]}
                  slot={slot}
                  position={position}
                  centered={offset === 0}
                  onSelect={(event) => {
                    if (event.detail && ignoreClick.current) return;
                    goTo(slot, offset === 0);
                    if (offset === 0) setDetailOpen(true);
                  }}
                />
              );
            })}
          </div>
        </div>
      )}
      {!detailOpen && count > 1 && (
        <div className={styles.toolbar}>
          <p className={styles.hint}>
            <span aria-hidden="true">↔</span> Deslizá o arrastrá para explorar
          </p>
          <p className={styles.counter} aria-live="polite" aria-atomic="true">
            <span className="sr-only">Servicio </span>
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            <span className="sr-only">. {service.titulo}</span>
          </p>
        </div>
      )}
    </div>
  );
}
