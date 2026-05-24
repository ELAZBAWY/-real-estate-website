"use client";

import { Edit, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { properties as seedProperties } from "@/data/properties";
import { cn, formatPrice, propertyTypeLabel, statusLabel } from "@/lib/utils";
import { Property, PropertyStatus } from "@/types/property";

const inputClass =
  "w-full border border-border bg-bg px-3 py-3 text-sm text-heading outline-none transition-all duration-300 focus:border-gold";

export function UnitTable() {
  const [units, setUnits] = useState(seedProperties);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Property | null>(null);

  const filteredUnits = useMemo(
    () =>
      units.filter((unit) => {
        const queryMatch =
          unit.title.toLowerCase().includes(query.toLowerCase()) ||
          unit.location.toLowerCase().includes(query.toLowerCase());
        const statusMatch = status ? unit.status === status : true;
        return queryMatch && statusMatch;
      }),
    [query, status, units]
  );

  const toggleStatus = (id: string) => {
    const next: Record<PropertyStatus, PropertyStatus> = {
      available: "reserved",
      reserved: "sold",
      sold: "available"
    };
    setUnits((current) =>
      current.map((unit) =>
        unit.id === id ? { ...unit, status: next[unit.status] } : unit
      )
    );
  };

  const deleteUnit = (id: string) => {
    if (window.confirm("Delete this unit?")) {
      setUnits((current) => current.filter((unit) => unit.id !== id));
    }
  };

  const saveUnit = (unit: Property) => {
    setUnits((current) => {
      const exists = current.some((item) => item.id === unit.id);
      return exists
        ? current.map((item) => (item.id === unit.id ? unit : item))
        : [unit, ...current];
    });
    setEditing(null);
  };

  const newUnit = (): Property => ({
    ...seedProperties[0],
    id: `unit-${Date.now()}`,
    title: "New Luxury Unit",
    status: "available",
    featured: false
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-3 border border-border bg-surface p-4 md:grid-cols-[1fr_220px_auto]">
        <label className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={18} />
          <input
            className={`${inputClass} pl-10`}
            placeholder="Search unit or location"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select
          className={inputClass}
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="available">Available</option>
          <option value="reserved">Reserved</option>
          <option value="sold">Sold</option>
        </select>
        <Button onClick={() => setEditing(newUnit())}>
          <Plus size={16} />
          Add New Unit
        </Button>
      </div>

      <div className="overflow-x-auto border border-border">
        <table className="w-full min-w-[900px] border-collapse bg-surface text-left">
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-[0.16em] text-gold">
              <th className="p-4">Unit Name</th>
              <th className="p-4">Type</th>
              <th className="p-4">Location</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUnits.map((unit) => (
              <tr key={unit.id} className="border-b border-border text-sm text-muted">
                <td className="p-4 font-semibold text-heading">{unit.title}</td>
                <td className="p-4">{propertyTypeLabel(unit.type)}</td>
                <td className="p-4">{unit.location}</td>
                <td className="p-4 text-gold">{formatPrice(unit.price)}</td>
                <td className="p-4">
                  <Badge status={unit.status} />
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <IconButton label="Edit" onClick={() => setEditing(unit)}>
                      <Edit size={16} />
                    </IconButton>
                    <IconButton label="Delete" onClick={() => deleteUnit(unit.id)}>
                      <Trash2 size={16} />
                    </IconButton>
                    <button
                      onClick={() => toggleStatus(unit.id)}
                      className="border border-border px-3 py-2 text-xs uppercase tracking-[0.12em] transition-all duration-300 hover:border-gold hover:text-gold"
                    >
                      {statusLabel(unit.status)}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing ? <UnitModal unit={editing} onClose={() => setEditing(null)} onSave={saveUnit} /> : null}
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className="grid h-9 w-9 place-items-center border border-border text-muted transition-all duration-300 hover:border-gold hover:text-gold"
    >
      {children}
    </button>
  );
}

function UnitModal({
  unit,
  onClose,
  onSave
}: {
  unit: Property;
  onClose: () => void;
  onSave: (unit: Property) => void;
}) {
  const [draft, setDraft] = useState(unit);
  const update = <K extends keyof Property>(key: K, value: Property[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-heading/25 p-5 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-gold/40 bg-surface p-6 shadow-gold">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl">Unit Details</h2>
          <button className="text-muted hover:text-gold" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Title">
            <input className={inputClass} value={draft.title} onChange={(event) => update("title", event.target.value)} />
          </Field>
          <Field label="Type">
            <select className={inputClass} value={draft.type} onChange={(event) => update("type", event.target.value as Property["type"])}>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="townhouse">Townhouse</option>
              <option value="office">Office</option>
              <option value="commercial">Commercial</option>
            </select>
          </Field>
          <Field label="Location">
            <input className={inputClass} value={draft.location} onChange={(event) => update("location", event.target.value)} />
          </Field>
          <Field label="Compound">
            <input className={inputClass} value={draft.compound} onChange={(event) => update("compound", event.target.value)} />
          </Field>
          <Field label="Price">
            <input className={inputClass} type="number" value={draft.price} onChange={(event) => update("price", Number(event.target.value))} />
          </Field>
          <Field label="Area">
            <input className={inputClass} type="number" value={draft.area} onChange={(event) => update("area", Number(event.target.value))} />
          </Field>
          <Field label="Bedrooms">
            <input className={inputClass} type="number" value={draft.bedrooms} onChange={(event) => update("bedrooms", Number(event.target.value))} />
          </Field>
          <Field label="Bathrooms">
            <input className={inputClass} type="number" value={draft.bathrooms} onChange={(event) => update("bathrooms", Number(event.target.value))} />
          </Field>
          <Field label="Status">
            <select className={inputClass} value={draft.status} onChange={(event) => update("status", event.target.value as PropertyStatus)}>
              <option value="available">Available</option>
              <option value="reserved">Reserved</option>
              <option value="sold">Sold</option>
            </select>
          </Field>
          <Field label="Delivery Year">
            <input className={inputClass} type="number" value={draft.deliveryYear} onChange={(event) => update("deliveryYear", Number(event.target.value))} />
          </Field>
          <Field label="Finishing">
            <select className={inputClass} value={draft.finishing} onChange={(event) => update("finishing", event.target.value as Property["finishing"])}>
              <option value="fully">Fully Finished</option>
              <option value="semi">Semi Finished</option>
              <option value="core">Core & Shell</option>
            </select>
          </Field>
          <Field label="Featured">
            <select className={inputClass} value={draft.featured ? "yes" : "no"} onChange={(event) => update("featured", event.target.value === "yes")}>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </Field>
          <div className="md:col-span-2">
            <Field label="Description">
              <textarea className={cn(inputClass, "min-h-32")} value={draft.description} onChange={(event) => update("description", event.target.value)} />
            </Field>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => onSave(draft)}>Save Unit</Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold uppercase tracking-[0.16em] text-gold">
        {label}
      </span>
      {children}
    </label>
  );
}
