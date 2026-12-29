import {
  ArrowDown,
  Check,
  FileText,
  Globe,
  MessageCircleQuestion,
  MousePointer2,
  Package,
  Truck,
  Zap,
} from "lucide-react";

const sources = [
  [FileText, "Shipping guide.pdf", "Document"],
  [Globe, "Delivery help center", "Website"],
  [MessageCircleQuestion, "Tracking questions", "Q&A"],
] as const;

export function SourcePreview({ animated = false }: { animated?: boolean }) {
  return (
    <div className="source-preview">
      <b>Knowledge sources</b>
      {sources.map(([Icon, name, type]) => (
        <div className="source-row" key={name}>
          <Icon size={20} />
          <span>
            {name}
            <small>{type}</small>
          </span>
          <Check size={17} />
        </div>
      ))}
      <div className="source-link">
        <Zap size={16} />
        {animated ? "Connect to order tracking" : "Order tracking connected"}
      </div>
      <MousePointer2
        aria-hidden="true"
        className="source-cursor"
        size={28}
        fill="#111"
        color="white"
      />
    </div>
  );
}

export function OrderPreview() {
  return (
    <div className="order-preview">
      <b>Order tracking</b>
      <div>
        <Package />
        Find the order number
      </div>
      <ArrowDown />
      <div>
        <Zap />
        Look up the shipment
      </div>
      <ArrowDown />
      <div>
        <Truck />
        Share the delivery window
      </div>
    </div>
  );
}
