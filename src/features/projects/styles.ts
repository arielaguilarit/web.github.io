import styled from "styled-components";

export const Catalog = styled.section`
  .catalog-filter {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    margin: 24px 0 12px;
  }
  label { font-weight: 700; }
  select {
    max-width: 100%;
    min-height: 44px;
    padding: 8px 12px;
    border: 1px solid #64748b;
    border-radius: 8px;
    background: white;
    color: #0f172a;
    font: inherit;
  }
  select:focus-visible, a:focus-visible {
    outline: 3px solid #0f766e;
    outline-offset: 3px;
  }
  .catalog-count { margin-bottom: 24px; }
`;

export const ProjectGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 0;

  li { min-width: 0; }
  article {
    height: 100%;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    background: white;
    overflow-wrap: anywhere;
  }
  .project-category { font-size: .85rem; font-weight: 700; color: #0f766e; }
  h3 { margin: 8px 0; color: #0f172a; }
  .project-status { font-weight: 700; margin-bottom: 12px; }
  dl { display: grid; gap: 12px; margin: 20px 0; }
  dt { color: #0f172a; font-weight: 700; }
  dd { margin: 4px 0 0; color: #475569; }
  a { display: inline-block; min-height: 44px; padding: 10px 0; }
`;
