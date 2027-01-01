import React, { useEffect, useRef, useState } from "react";
import avatar from "../../Assets/avatar.jpeg";
import { getPapersByTopic } from "../Publications/publications";
import { PaperList } from "../Section";
import categories from "./graphData";

// Two arrangements of the same graph: landscape, and portrait for phones.
const WIDE = {
  width: 1000,
  height: 540,
  me: 80,
  hub: 72,
  hubX: 290,
  hubY: 135,
  item: 48,
  spreadX: 340,
  spreadY: 170,
};
const NARROW = {
  width: 560,
  height: 640,
  me: 66,
  hub: 70,
  hubX: 150,
  hubY: 190,
  item: 46,
  spreadX: 205,
  spreadY: 215,
};
const SIDES = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
];
const phone = window.matchMedia("(max-width: 767px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Groups with many items open as a plain grid of icons instead of a graph.
const isBig = (category) => Boolean(category) && category.items.length > 6;

// Where every node should be, and its opacity. In the overview the four groups
// surround the photo; an open group takes the center with its items around it.
function getLayout(openId, size) {
  const center = { x: size.width / 2, y: size.height / 2 };
  const layout = { me: { ...center, r: size.me, o: openId ? 0 : 1 } };

  categories.forEach((category, i) => {
    const isOpen = category.id === openId;
    const [sideX, sideY] = SIDES[i];
    const hub = isOpen
      ? center
      : { x: center.x + sideX * size.hubX, y: center.y + sideY * size.hubY };
    layout[category.id] = { ...hub, r: size.hub, o: openId && !isOpen ? 0 : 1 };

    const count = category.items.length;
    const outward = Math.atan2(sideY, sideX);
    // Six items start off the vertical axis in landscape, to clear the hub.
    const start =
      size === WIDE && count > 5 ? -Math.PI / 3 : -Math.PI / 2;
    // Closed groups show their items as dots, on the side facing outwards.
    const fan = isBig(category) ? 3.7 : 1.7;
    const dot = isBig(category) ? 6.5 : 9;
    category.items.forEach((item, j) => {
      const angle = isOpen
        ? start + (j * 2 * Math.PI) / count
        : outward + (j / (count - 1) - 0.5) * fan;
      const distanceX = isOpen ? size.spreadX : size.hub + 32;
      const distanceY = isOpen ? size.spreadY : size.hub + 32;
      layout[`${category.id}/${item.label}`] = {
        x: hub.x + Math.cos(angle) * distanceX,
        y: hub.y + Math.sin(angle) * distanceY,
        r: isOpen ? size.item : dot,
        o: openId && !isOpen ? 0 : 1,
        // Above the group, the label goes on top of the icon, so that the line
        // to the group does not run through it.
        labelAbove: Math.sin(angle) < -0.55,
      };
    });
  });
  return layout;
}

// Eases the nodes towards their layout and keeps them gently floating.
function useAnimatedLayout(openId, size) {
  const [nodes, setNodes] = useState(() => getLayout(openId, size));
  const current = useRef(nodes);

  useEffect(() => {
    const target = getLayout(openId, size);
    if (reducedMotion.matches) {
      current.current = target;
      setNodes(target);
      return undefined;
    }
    // setNodes can trigger this effect's cleanup while a step is still running,
    // so a flag is needed to keep that step from scheduling another frame.
    let active = true;
    let frame;
    let last = performance.now();
    const step = (now) => {
      const ease = 1 - Math.exp(-Math.max(0, now - last) / 130);
      last = now;
      const base = {};
      const shown = {};
      Object.keys(target).forEach((id, i) => {
        const node = { labelAbove: target[id].labelAbove };
        ["x", "y", "r", "o"].forEach((key) => {
          const from = current.current[id][key];
          node[key] = from + (target[id][key] - from) * ease;
        });
        base[id] = node;
        shown[id] = {
          ...node,
          x: node.x + Math.sin(now / 1100 + i * 1.7) * 3,
          y: node.y + Math.cos(now / 1300 + i * 2.3) * 3,
        };
      });
      current.current = base;
      setNodes(shown);
      if (active) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, [openId, size]);

  return nodes;
}

function useGraphSize() {
  const [size, setSize] = useState(phone.matches ? NARROW : WIDE);
  useEffect(() => {
    const update = () => setSize(phone.matches ? NARROW : WIDE);
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);
  return size;
}

// Splits a label in two lines when it is long. An item with `oneLine` stays on
// one, unless it is too long for the space beside the group on phones.
function toLines({ label, oneLine }, size) {
  const fits = size === WIDE || label.length <= 20;
  if (label.length <= 11 || !label.includes(" ") || (oneLine && fits)) {
    return [label];
  }
  const cut = label.lastIndexOf(" ");
  return [label.slice(0, cut), label.slice(cut + 1)];
}

function ItemIcon({ item, size }) {
  if (item.image) {
    return (
      <image
        href={item.image}
        x={-size / 2}
        y={-size / 2}
        width={size}
        height={size}
      />
    );
  }
  if (item.icon) {
    const Icon = item.icon;
    return (
      <Icon x={-size / 2} y={-size / 2} size={size} color={item.color} />
    );
  }
  return (
    <text y="7" className="graph-glyph">
      {item.glyph}
    </text>
  );
}

function GraphNode({ node, className, label, onSelect, onHover, children, ...rest }) {
  // Without an action the node is only an illustration, not a button.
  if (!onSelect) {
    return (
      <g
        transform={`translate(${node.x} ${node.y})`}
        className={`graph-node graph-static ${className}`}
      >
        {children}
      </g>
    );
  }
  return (
    <g
      transform={`translate(${node.x} ${node.y})`}
      className={`graph-node ${className}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      onMouseEnter={() => onHover && onHover(true)}
      onMouseLeave={() => onHover && onHover(false)}
      onFocus={() => onHover && onHover(true)}
      onBlur={() => onHover && onHover(false)}
      {...rest}
    >
      {children}
    </g>
  );
}

function Details({ category, item }) {
  if (!item) return null;
  const papers =
    category.id === "research" ? getPapersByTopic(item.label) : [];
  return (
    <div className="graph-details" aria-live="polite">
      <h3 className="title">{item.label}</h3>
      <p>{item.text}</p>
      {papers.length > 0 && <PaperList papers={papers} />}
    </div>
  );
}

function ItemGrid({ category }) {
  return (
    <ul className="item-grid" aria-label={category.label}>
      {category.items.map((item) => (
        <li key={item.label}>
          <svg viewBox="-32 -32 64 64" className="graph-item" aria-hidden="true">
            <circle r="32" />
            <ItemIcon item={item} size={34} />
          </svg>
          {item.label}
        </li>
      ))}
    </ul>
  );
}

function AboutGraph() {
  const [openId, setOpenId] = useState(null);
  const [itemLabel, setItemLabel] = useState(null);
  const [hoverId, setHoverId] = useState(null);
  const size = useGraphSize();
  const nodes = useAnimatedLayout(openId, size);

  const openCategory = categories.find((c) => c.id === openId);
  const openItem =
    openCategory && openCategory.items.find((i) => i.label === itemLabel);

  function open(id) {
    setOpenId(id);
    setItemLabel(null);
    setHoverId(null);
  }

  return (
    <div className="tile about-graph">
      <div className="chips" role="group" aria-label="Groups">
        {[{ id: null, label: "Overview" }, ...categories].map((group) => (
          <button
            key={group.label}
            type="button"
            className="chip"
            aria-pressed={group.id === openId}
            onClick={() => open(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>

      {isBig(openCategory) ? (
        <ItemGrid category={openCategory} />
      ) : (
        <svg
          viewBox={`0 0 ${size.width} ${size.height}`}
          role="group"
          aria-label="Graph about me"
        >
          <defs>
            <clipPath id="graph-avatar">
              <circle r={nodes.me.r} />
            </clipPath>
          </defs>

          {categories.map((category) => {
            const hub = nodes[category.id];
            return (
              <g key={category.id} opacity={hub.o}>
                <line
                  className="graph-link"
                  x1={nodes.me.x}
                  y1={nodes.me.y}
                  x2={hub.x}
                  y2={hub.y}
                  opacity={nodes.me.o}
                />
                {category.items.map((item) => {
                  const node = nodes[`${category.id}/${item.label}`];
                  return (
                    <line
                      key={item.label}
                      className="graph-link"
                      x1={hub.x}
                      y1={hub.y}
                      x2={node.x}
                      y2={node.y}
                    />
                  );
                })}
              </g>
            );
          })}

          <g
            transform={`translate(${nodes.me.x} ${nodes.me.y})`}
            opacity={nodes.me.o}
            className="graph-me"
          >
            <image
              href={avatar}
              x={-nodes.me.r}
              y={-nodes.me.r}
              width={nodes.me.r * 2}
              height={nodes.me.r * 2}
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#graph-avatar)"
            />
            <circle r={nodes.me.r} />
          </g>

          {categories.map((category) => {
            const isOpen = category.id === openId;
            const hub = nodes[category.id];
            // Groups that have faded out are gone for mouse and keyboard too.
            if (openId && !isOpen && hub.o < 0.05) return null;
            const Icon = category.icon;
            const dimmed = !openId && hoverId && hoverId !== category.id;
            return (
              <g key={category.id} opacity={dimmed ? 0.35 : hub.o}>
                {category.items.map((item) => {
                  const node = nodes[`${category.id}/${item.label}`];
                  if (!isOpen) {
                    return (
                      <circle
                        key={item.label}
                        className="graph-dot"
                        cx={node.x}
                        cy={node.y}
                        r={node.r}
                      />
                    );
                  }
                  const lines = toLines(item, size);
                  const labelY = node.labelAbove
                    ? -node.r - 13 - (lines.length - 1) * 21
                    : node.r + 25;
                  return (
                    <GraphNode
                      key={item.label}
                      node={node}
                      className={`graph-item ${
                        item.label === itemLabel ? "graph-selected" : ""
                      }`}
                      label={item.label}
                      aria-pressed={item.label === itemLabel}
                      onSelect={item.text && (() => setItemLabel(item.label))}
                    >
                      <circle r={node.r} />
                      <ItemIcon item={item} size={node.r * 1.05} />
                      {lines.map((line, i) => (
                        <text
                          key={line}
                          y={labelY + i * 21}
                          className="graph-label"
                        >
                          {line}
                        </text>
                      ))}
                    </GraphNode>
                  );
                })}
                <GraphNode
                  node={hub}
                  className="graph-hub"
                  label={category.label}
                  aria-expanded={isOpen}
                  onSelect={() => open(isOpen ? null : category.id)}
                  onHover={(on) => setHoverId(on ? category.id : null)}
                >
                  <circle r={hub.r} />
                  <Icon x={-20} y={-36} size={40} />
                  <text y="32" className="graph-hub-label">
                    {category.label}
                  </text>
                </GraphNode>
              </g>
            );
          })}
        </svg>
      )}
      <Details category={openCategory} item={openItem} />
    </div>
  );
}

export default AboutGraph;
