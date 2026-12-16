type Props = {
  nodes: readonly string[];
  active: string | undefined;
  metrics: Record<string, number>;
};
export function Diagram({ nodes, active, metrics }: Props) {
  return (
    <>
      <ol className="flow" aria-label="Diagrama de la simulación">
        {nodes.map((node) => (
          <li key={node} aria-current={active === node ? "step" : undefined}>
            {node}
          </li>
        ))}
      </ol>
      <dl className="metrics" aria-label="Contadores de la simulación">
        {Object.entries(metrics).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
