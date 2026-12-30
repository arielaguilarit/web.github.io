import { useRef, useState, useSyncExternalStore } from "react";
import styled from "styled-components";
import { getConsentChoice, saveConsent, subscribeConsent, type ConsentDecision } from "./consent";

// A pure initializer lets disabled Vite builds discard these styles entirely.
const Panel = /* @__PURE__ */ (() => styled.section`
  background: #162a37;
  color: #edf6fc;
  border-bottom: 1px solid #365363;
  padding: 14px max(16px, calc((100% - 1160px) / 2));
  font-size: 0.9rem;
  line-height: 1.5;

  .privacy-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .privacy-title {
    font-size: 1rem;
    font-weight: 750;
    color: #9af4e1;
  }

  .privacy-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  button {
    min-height: 44px;
    padding: 8px 14px;
    border: 1px solid #8ba8b7;
    border-radius: 8px;
    color: #edf6fc;
    background: #244552;
    font: inherit;
    font-weight: 650;
    cursor: pointer;
  }

  button:hover {
    background: #315967;
  }

  details {
    margin-top: 8px;
    color: #c7dce6;
    max-width: 75ch;
  }

  summary {
    cursor: pointer;
    width: fit-content;
    min-height: 24px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  details p {
    margin-top: 8px;
  }

  a {
    color: #9af4e1;
    text-decoration: underline;
  }

  .privacy-error {
    color: #ffd3a2;
    margin-top: 8px;
  }

  :is(button, summary, a):focus-visible {
    outline: 3px solid #ffd3a2;
    outline-offset: 3px;
  }

  @media (max-width: 760px) {
    .privacy-row {
      flex-direction: column;
      align-items: stretch;
      gap: 8px;
    }
    .privacy-actions button {
      flex: 1;
    }
  }
`)();

export function PrivacyPreferences() {
  const decision = useSyncExternalStore(subscribeConsent, getConsentChoice, () => "undecided");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLParagraphElement>(null);
  const expanded = decision === "undecided" || editing;

  function choose(value: ConsentDecision) {
    const success = saveConsent(value);
    setError(!success);
    setEditing(!success);
    if (success) {
      // The selected action is removed; return focus to the persistent control.
      requestAnimationFrame(() => toggleRef.current?.focus());
    }
  }

  return (
    <Panel aria-label="Privacidad y preferencias">
      <div className="privacy-row">
        <div>
          <p className="privacy-title" ref={headingRef} tabIndex={-1}>
            Analítica opcional
          </p>
          {expanded ? (
            <p>
              Con tu permiso utilizaremos Google Analytics para saber qué páginas y proyectos
              reciben visitas y mejorar este portafolio. Puedes aceptar o rechazar sin afectar tu
              navegación y cambiar tu elección en cualquier momento.
            </p>
          ) : (
            <p>Preferencia guardada: {decision === "accepted" ? "aceptada" : "rechazada"}.</p>
          )}
        </div>
        <div className="privacy-actions">
          {expanded ? (
            <>
              <button type="button" onClick={() => choose("accepted")}>
                Aceptar analítica
              </button>
              <button type="button" onClick={() => choose("rejected")}>
                Rechazar analítica
              </button>
            </>
          ) : (
            <button
              type="button"
              ref={toggleRef}
              onClick={() => {
                setEditing(true);
                requestAnimationFrame(() => headingRef.current?.focus());
              }}
            >
              Cambiar preferencias
            </button>
          )}
        </div>
      </div>
      <details>
        <summary>Cómo protegeremos tu privacidad</summary>
        <p>
          Solo si autorizas Google Analytics, conoceremos las páginas y proyectos consultados para
          mejorar el portafolio. La medición puede incluir rutas, interacciones, información técnica
          del dispositivo y del navegador, e identificadores de cookies. Google podría tratar esos
          datos fuera de Chile. No se prevé publicidad personalizada, identificadores de usuario ni
          envío de datos de contacto.
        </p>
        <p>
          Tu elección actual se conserva en este navegador hasta que la cambies o elimines los datos
          locales. Puedes rechazar o cambiar tu preferencia en cualquier momento. Cambiarla no
          elimina datos que pudieran haberse recogido antes.
        </p>
        <p>
          Responsable del portafolio: Ariel Aguilar. Para consultas y solicitudes sobre tus datos,
          escribe al <a href="mailto:ariel.aguilarit@gmail.com">contacto profesional</a>. Consulta
          también la{" "}
          <a href="https://policies.google.com/privacy/partners?hl=es" rel="noreferrer">
            información de Google sobre los datos de sitios asociados
          </a>
          . Los datos de usuario y evento se conservan durante dos meses; los informes agregados
          tienen un tratamiento distinto. Aviso: 30/12/2026, versión 2.
        </p>
      </details>
      {error && (
        <p className="privacy-error" role="alert">
          No pudimos guardar tu elección en el navegador. La analítica permanece desactivada en esta
          visita. Puedes volver a intentarlo o eliminar los datos guardados del sitio desde tu
          navegador.
        </p>
      )}
    </Panel>
  );
}
