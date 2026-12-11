import React, { useState } from "react";
import { api, Row, fmt } from "./api";
import { useLoad } from "./Tools";
import { Panel, Table, Pill, Code } from "./ui";
type Action = (
  operation: () => Promise<unknown>,
  success: string,
) => Promise<void>;
export function Market({
  rev,
  sites,
  lots,
  role,
  act,
}: {
  rev: number;
  sites: Row[];
  lots: Row[];
  role: string;
  act: Action;
}) {
  const [orders] = useLoad("/listings", rev),
    [pairs] = useLoad("/opportunities", rev);
  const [side, S] = useState("offer");
  const own = sites.filter((s) => s.owned);
  return (
    <>
      <Panel title="Eligible offer and demand pairs">
        <Table
          heads={[
            "Offer",
            "Demand",
            "Material",
            "Direct capacity",
            "Quality gate",
          ]}
          rows={(pairs || []).map((v: Row) => [
            v.offer,
            v.demand,
            v.material,
            fmt(v.max_direct_t) + " t",
            <Pill v={v.gate} />,
          ])}
        />
      </Panel>
      <Panel title="Supply and demand book">
        <Table
          heads={[
            "Listing",
            "Site",
            "Side",
            "Material",
            "Tonnes",
            "Grant",
            "Action",
          ]}
          rows={(orders || []).map((v: Row) => [
            v.id,
            v.site,
            v.side,
            v.material,
            fmt(v.quantity_t),
            <Pill v={v.shared ? "published" : "private"} />,
            v.owned && role === "steward" ? (
              <button
                onClick={() =>
                  act(
                    () =>
                      api("/listings/" + v.id + "/grant", "PUT", {
                        version: v.version,
                        active: !v.shared,
                      }),
                    "Listing grant updated",
                  )
                }
              >
                {v.shared ? "Withdraw" : "Publish"}
              </button>
            ) : (
              "Owner only"
            ),
          ])}
        />
      </Panel>
      {role === "steward" && own.length > 0 && (
        <Panel title="Register private listing">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget);
              act(
                () =>
                  api("/listings", "POST", {
                    site: d.get("site"),
                    side,
                    lot: side === "offer" ? d.get("lot") : null,
                    material: d.get("material"),
                    quantity_t: Number(d.get("quantity")),
                    min_cotton:
                      d.get("min_cotton") === ""
                        ? null
                        : Number(d.get("min_cotton")),
                    expires: d.get("expiry"),
                  }),
                "Private listing registered",
              );
            }}
          >
            <div className="formrow">
              <label>
                Side
                <select value={side} onChange={(e) => S(e.target.value)}>
                  <option>offer</option>
                  <option>demand</option>
                </select>
              </label>
              <label>
                Site
                <select name="site">
                  {own.map((v) => (
                    <option value={v.id} key={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              {side === "offer" && (
                <label>
                  Private lot
                  <select name="lot">
                    {lots
                      .filter((v) => v.owner_view)
                      .map((v) => (
                        <option key={v.id}>{v.id}</option>
                      ))}
                  </select>
                </label>
              )}
              <label>
                Material
                <input
                  name="material"
                  required
                  defaultValue="cotton-clipping"
                />
              </label>
            </div>
            <div className="formrow">
              <label>
                Quantity (t)
                <input
                  name="quantity"
                  type="number"
                  step="any"
                  min=".001"
                  required
                />
              </label>
              <label>
                Minimum cotton fraction
                <input
                  name="min_cotton"
                  type="number"
                  step=".01"
                  min="0"
                  max="1"
                />
              </label>
              <label>
                Expiry
                <input
                  name="expiry"
                  required
                  defaultValue="2026-12-10T00:00:00Z"
                />
              </label>
            </div>
            <button>Register private listing</button>
          </form>
        </Panel>
      )}
    </>
  );
}
export function Settings({ rev }: { rev: number }) {
  const [v] = useLoad("/system/readiness", rev);
  return (
    <div className="two">
      <Panel title="Installation">
        <Table
          heads={["Setting", "Effective value"]}
          rows={
            v
              ? Object.entries(v).map(([k, a]) => [
                  k.replaceAll("_", " "),
                  Array.isArray(a)
                    ? a.join(", ")
                    : typeof a === "boolean"
                      ? a
                        ? "Enabled"
                        : "Disabled"
                      : String(a),
                ])
              : []
          }
        />
      </Panel>
      <Panel title="API reference">
        <div className="detail">
          <p>
            Browse the versioned request and response contracts for this
            installation.
          </p>
          <a className="link" href="/api/docs" target="_blank" rel="noreferrer">
            Open API documentation →
          </a>
        </div>
      </Panel>
    </div>
  );
}
export function Passport({ id, rev }: { id: string; rev: number }) {
  const [data] = useLoad(
    id ? "/lots/" + encodeURIComponent(id) + "/passport" : "",
    rev,
  );
  if (!data) return null;
  return (
    <Panel title={"Passport · " + id}>
      <div className="detail">
        <div className="line">
          Revision <b>{data.lot.version}</b>
        </div>
        <div className="line">
          Assay method <b>{data.lot.method}</b>
        </div>
        <div className="line">
          Validity ends <b>{data.lot.valid_until}</b>
        </div>
        {data.policy_hash && (
          <>
            <small>Publication decision digest</small>
            <code className="break">{data.policy_hash}</code>
          </>
        )}
        <details>
          <summary>
            {data.public_envelope
              ? "Inspect authorized public envelope"
              : "Inspect private lot record"}
          </summary>
          <Code v={data.public_envelope || data.lot} />
        </details>
      </div>
    </Panel>
  );
}
