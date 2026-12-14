import React, { useEffect, useState } from "react";
import { api, Row, fmt } from "./api";
import { Cairo3DMap, CITY_CATEGORIES } from "./Cairo3DMap";
import { Icon } from "./ui";
import "./city-page.css";

type NetworkSummary = {
  entity_count?: number; factory_count?: number; laboratory_count?: number;
  logistics_provider_count?: number; support_provider_count?: number;
  zone_count?: number; sector_count?: number; counts_by_category?: Record<string, number>;
};
const sectorLabel: Record<string,string> = {
  Petrochemicals:"البتروكيماويات", Textiles:"المنسوجات", "Food & Beverage":"الأغذية والمشروبات",
  Metals:"المعادن", Cement:"الأسمنت", Paper:"الورق", Plastics:"البلاستيك", Glass:"الزجاج",
  Pharmaceuticals:"الأدوية", Agriculture:"الصناعات الزراعية"
};
const categoryLabel: Record<string, string> = {
  manufacturer: "مصنع", laboratory: "معمل اختبار وجودة", logistics_provider: "شركة نقل ولوجستيات",
  processor: "منشأة معالجة", recycler: "منشأة إعادة تدوير", warehouse: "مخزن صناعي",
  waste_manager: "إدارة مخلفات", treatment: "معالجة بيئية", trader: "تاجر / وسيط صناعي",
};

export default function CairoCityPage() {
  const [summary, setSummary] = useState<NetworkSummary | null>(null);
  const [selectedId, setSelectedId] = useState("");
  const [entity, setEntity] = useState<Row | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(true);
  const [entityError, setEntityError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    let alive = true;
    api<Row>("/connection-ground/cairo?page=1&page_size=1")
      .then((data) => { if (alive) setSummary(data.summary || null); })
      .catch(() => { if (alive) setSummary(null); })
      .finally(() => { if (alive) setLoadingSummary(false); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!selectedId) { setEntity(null); setEntityError(""); return; }
    let alive = true; setEntity(null); setEntityError("");
    api<Row>(`/connection-ground/cairo/entities/${encodeURIComponent(selectedId)}`)
      .then((data) => { if (alive) setEntity(data); })
      .catch((error) => { if (alive) setEntityError((error as Error).message || "تعذر تحميل ملف الجهة"); });
    return () => { alive = false; };
  }, [selectedId]);

  const offers = Array.isArray(entity?.offers) ? entity!.offers.slice(0, 3) : [];
  const demands = Array.isArray(entity?.demands) ? entity!.demands.slice(0, 3) : [];
  const location = entity?.location || {};
  const catCount = summary?.counts_by_category || {};
  const sectorName = sectorLabel[String(entity?.sector || "")] || String(entity?.sector || "قطاع صناعي");
  const entityTitle = entity ? `${categoryLabel[entity.category] || "جهة صناعية"} · ${sectorName} · ${String(entity.id || "").match(/(\d+)$/)?.[1] || entity.id}` : "";

  return (
    <main className="city-page-main" dir="rtl">
      <div className="city-page-titlebar">
        <div>
          <div className="eyebrow">ECOLOOP NEXUS / الشبكة الصناعية الرقمية</div>
          <h1>أرض الاتصال الصناعي — القاهرة الافتراضية</h1>
          <p>مدينة صناعية ثلاثية الأبعاد تضم المصانع والمعامل ومقدمي المعالجة والنقل والخدمات اللوجستية المسجلين في المحاكاة.</p>
        </div>
        <div className="city-page-status"><i/> محاكاة محلية · بيانات اصطناعية · للعرض فقط</div>
      </div>

      <div className="city-page-metrics">
        <div><span>إجمالي الجهات</span><b>{loadingSummary ? "…" : fmt(summary?.entity_count)}</b><small>كل الكيانات المسجلة في المحاكاة</small></div>
        <div><span>المصانع</span><b>{loadingSummary ? "…" : fmt(summary?.factory_count)}</b><small>مصادر المواد والطلب الصناعي</small></div>
        <div><span>المعامل</span><b>{loadingSummary ? "…" : fmt(summary?.laboratory_count)}</b><small>التحليل والاختبار والجودة</small></div>
        <div><span>النقل واللوجستيات</span><b>{loadingSummary ? "…" : fmt(summary?.logistics_provider_count)}</b><small>شركات النقل ومقدمو الخدمات</small></div>
        <div><span>مقدمو الخدمات</span><b>{loadingSummary ? "…" : fmt(summary?.support_provider_count)}</b><small>معالجة وتدوير وتخزين وغيرها</small></div>
        <div><span>المناطق الصناعية</span><b>{loadingSummary ? "…" : fmt(summary?.zone_count)}</b><small>عناقيد صناعية افتراضية</small></div>
      </div>

      <section className="city-filterbar" aria-label="تصفية الجهات">
        <div className="city-filter-title"><Icon name="sliders" size={16}/> تصفية العناصر الظاهرة</div>
        <button className={categoryFilter === "all" ? "active" : ""} onClick={() => setCategoryFilter("all")}>كل الجهات <b>{fmt(summary?.entity_count)}</b></button>
        {CITY_CATEGORIES.map((category) => (
          <button key={category.id} className={categoryFilter === category.id ? "active" : ""} onClick={() => setCategoryFilter(category.id)}>
            <i style={{ background: category.color, boxShadow: `0 0 9px ${category.color}` }}/>{category.label}<b>{fmt(catCount[category.id] || 0)}</b>
          </button>
        ))}
      </section>

      <Cairo3DMap onSelect={setSelectedId} selectedId={selectedId || undefined} categoryFilter={categoryFilter}/>

      <section className={`city-entity-dossier ${selectedId ? "is-selected" : "is-empty"}`}>
        <div className="city-dossier-head">
          <div><div className="eyebrow">ملف الجهة الصناعية / بيانات المحاكاة</div><h2>{entity ? entityTitle : (selectedId ? "جاري تحميل ملف الجهة..." : "اختر أي منشأة من المدينة لعرض ملفها")}</h2></div>
          {entity && <span className="city-entity-code">{entity.id}</span>}
        </div>
        {entityError && <div className="city-entity-error">{entityError}</div>}
        {entity ? <>
          <div className="city-entity-tags"><span>{categoryLabel[entity.category] || "جهة صناعية"}</span><span>{sectorName}</span><span>{String(entity.profile_status || "ملف تجريبي").replaceAll("_", " ")}</span></div>
          <div className="city-entity-grid">
            <div><small>المنطقة الصناعية</small><b>{location.zone_name || "غير محددة"}</b></div>
            <div><small>النطاق الجغرافي</small><b>{location.governorate || "القاهرة الكبرى الافتراضية"}</b></div>
            <div><small>جودة البيانات</small><b>{typeof entity.data_quality_score === "number" ? `${(entity.data_quality_score * 100).toFixed(1)}%` : "غير مقيمة"}</b></div>
            <div><small>موثوقية الجهة</small><b>{typeof entity.reliability_score === "number" ? `${(entity.reliability_score * 100).toFixed(1)}%` : "غير مقيمة"}</b></div>
          </div>
          <div className="city-entity-grid city-entity-grid-secondary">
            {entity.plant && <div><small>الطاقة الإنتاجية الشهرية</small><b>{fmt(entity.plant.production_capacity_t_month)} طن</b></div>}
            {entity.plant && <div><small>الإنتاج الفعلي الشهري</small><b>{fmt(entity.plant.actual_production_t_month)} طن</b></div>}
            {entity.waste_profile && <div><small>معدل توليد المخلفات</small><b>{fmt(entity.waste_profile.generation_t_day)} طن / يوم</b></div>}
            {entity.commercial && <div><small>تكلفة المعالجة</small><b>{fmt(entity.commercial.preprocessing_cost_egp_t)} جنيه / طن</b></div>}
          </div>
          <div className="city-material-columns">
            <div><div className="city-subhead"><Icon name="leaf" size={14}/> المواد المعروضة</div>{offers.length ? offers.map((offer: Row, i: number) => <div className="city-material-row" key={offer.offer_id || i}><b>{offer.material_name || offer.material_code || "مادة صناعية"}</b><span>{fmt(offer.quantity_available_t_month)} طن / شهر</span></div>) : <small className="city-no-data">لا توجد عروض مواد في هذا الملف التجريبي.</small>}</div>
            <div><div className="city-subhead"><Icon name="factory" size={14}/> المواد المطلوبة</div>{demands.length ? demands.map((demand: Row, i: number) => <div className="city-material-row" key={demand.demand_id || i}><b>{demand.material_name || demand.material_code || "مادة مطلوبة"}</b><span>{fmt(demand.required_quantity_t_month)} طن / شهر</span></div>) : <small className="city-no-data">لا توجد طلبات مواد في هذا الملف التجريبي.</small>}</div>
          </div>
          <div className="city-entity-note">سجل اصطناعي لأغراض العرض · الإحداثيات تمثيلية · لا تمثل عنوان شركة حقيقي</div>
        </> : <div className="city-dossier-empty"><Icon name="crosshair" size={18}/><span>اضغط على مصنع أو معمل أو شركة معالجة أو نقل أو مخزن داخل المدينة ثلاثية الأبعاد لاستعراض ملفها الصناعي.</span></div>}
      </section>
    </main>
  );
}
