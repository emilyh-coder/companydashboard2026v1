import { useState } from "react";
import {
  BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart
} from "recharts";

const TEAL="#0f766e", TEAL_LT="#ccfbf1", TEAL_MID="#0d9488";
const GOLD="#b45309", SLATE="#1e293b", MUTED="#64748b";
const COLORS=["#0f766e","#1d4ed8","#7c3aed","#be185d","#c2410c","#15803d","#0369a1","#a21caf","#b45309","#334155","#dc2626","#059669"];

const MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const monthlyTrend=MONTHS.map((m,i)=>({
  month:m,
  "2025":[382749,372392,359734,448833,482537,391285,487986,422934,464313,505374,389981,482845][i]||null,
  "2026":[null,null,447946,null,null,null,null,null,null,null,null,null][i]||null,
}));

const march26={netRevenue:447945.69,totalPayments:440586.47,grossCharges:526804.95,
  currentPayments:262526.60,deferredPayments:178059.87,discountRate:15.0,
  netAR:6908.11,uniquePatients:597,transactions:3766,businessDays:22};

const categories=[
  {name:"Wellness",nr:175719.54,pct:39.2},
  {name:"Peptide",nr:76961.03,pct:17.2},
  {name:"Aesthetic Inj.",nr:75250.92,pct:16.8},
  {name:"Lasers",nr:59917.38,pct:13.4},
  {name:"Aesthetic",nr:14522.21,pct:3.2},
  {name:"Retail",nr:13582.97,pct:3.0},
  {name:"Female SW",nr:13253.10,pct:3.0},
  {name:"Supplements",nr:9207.73,pct:2.1},
  {name:"IV Therapy",nr:7289.68,pct:1.6},
];

const providers=[
  {name:"Campbell, N.",nr:122534,pay:122389,patients:178,txns:1032,revPt:688},
  {name:"Golembiewski, F.",nr:92665,pay:92342,patients:132,txns:725,revPt:702},
  {name:"Miller, T.",nr:53806,pay:50182,patients:95,txns:361,revPt:566},
  {name:"Staten, M.",nr:47023,pay:47493,patients:70,txns:390,revPt:672},
  {name:"RevitalyzeMD",nr:42982,pay:42658,patients:154,txns:515,revPt:279},
  {name:"Tollett, E.",nr:40910,pay:40885,patients:84,txns:396,revPt:487},
];

const paymentMethods=[
  {name:"Credit Card",total:411601,current:244072,deferred:167530,pct:93.4},
  {name:"Cash",total:10277,current:7386,deferred:2891,pct:2.3},
  {name:"Transfer",total:6307,current:3011,deferred:3297,pct:1.4},
  {name:"Ext. Credit",total:4374,current:1845,deferred:2529,pct:1.0},
  {name:"Aspire",total:4002,current:3682,deferred:320,pct:0.9},
  {name:"Care Credit",total:1830,current:586,deferred:1243,pct:0.4},
  {name:"Alle",total:1386,current:1336,deferred:50,pct:0.3},
  {name:"Gift Card",total:808,current:608,deferred:200,pct:0.2},
];

const deferredByCategory=[
  {name:"Wellness",amount:107479,pct:60.4},
  {name:"Lasers",amount:36218,pct:20.3},
  {name:"Aesthetic Inj.",amount:13229,pct:7.4},
  {name:"Peptide",amount:6747,pct:3.8},
  {name:"Aesthetic",amount:5878,pct:3.3},
  {name:"Female SW",amount:3365,pct:1.9},
  {name:"IV Therapy",amount:2036,pct:1.1},
  {name:"Male SW",amount:1300,pct:0.7},
];

const weeklyData=[
  {week:"Week 1",days:5,nr:105611,pay:101912,avg:21122},
  {week:"Week 2",days:7,nr:83964,pay:83735,avg:11995},
  {week:"Week 3",days:5,nr:156118,pay:154765,avg:31224},
  {week:"Week 4",days:5,nr:102253,pay:100174,avg:20451},
];

const dailyData=[
  {label:"3/2",nr:28907,pay:27178,pts:61,txns:240},
  {label:"3/3",nr:27620,pay:24380,pts:67,txns:259},
  {label:"3/4",nr:11964,pay:10729,pts:45,txns:134},
  {label:"3/5",nr:20936,pay:25177,pts:57,txns:216},
  {label:"3/6",nr:16184,pay:14448,pts:35,txns:134},
  {label:"3/9",nr:23384,pay:22793,pts:59,txns:210},
  {label:"3/10",nr:24867,pay:25882,pts:55,txns:246},
  {label:"3/11",nr:10475,pay:8382,pts:37,txns:104},
  {label:"3/12",nr:10395,pay:10438,pts:41,txns:114},
  {label:"3/13",nr:14848,pay:16192,pts:34,txns:136},
  {label:"3/16",nr:23909,pay:21793,pts:51,txns:191},
  {label:"3/17",nr:34394,pay:34634,pts:50,txns:252},
  {label:"3/18",nr:37870,pay:37828,pts:36,txns:207},
  {label:"3/19",nr:38467,pay:38551,pts:62,txns:270},
  {label:"3/20",nr:21478,pay:21960,pts:38,txns:167},
  {label:"3/23",nr:17536,pay:18394,pts:47,txns:158},
  {label:"3/24",nr:20931,pay:17530,pts:56,txns:206},
  {label:"3/25",nr:22323,pay:22558,pts:44,txns:176},
  {label:"3/26",nr:19636,pay:19471,pts:40,txns:168},
  {label:"3/27",nr:21827,pay:22222,pts:35,txns:174},
];

const fmt=v=>`$${Math.round(v).toLocaleString()}`;
const fmt2=v=>`$${Math.abs(v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const fmtK=v=>`$${(v/1000).toFixed(0)}K`;

const KPICard=({label,value,sub,accent=TEAL,badge})=>(
  <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:"13px 16px",minWidth:0}}>
    <div style={{fontSize:10,color:MUTED,fontWeight:700,textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>{label}</div>
    <div style={{fontSize:21,fontWeight:800,color:accent,lineHeight:1.1}}>{value}</div>
    {sub&&<div style={{fontSize:11,color:MUTED,marginTop:3}}>{sub}</div>}
    {badge&&<div style={{display:"inline-block",marginTop:5,background:"#dcfce7",color:"#15803d",fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20}}>{badge}</div>}
  </div>
);

const SectionHeader=({children})=>(
  <div style={{fontSize:12,fontWeight:700,color:SLATE,borderBottom:`2px solid ${GOLD}`,paddingBottom:5,marginBottom:12,textTransform:"uppercase",letterSpacing:0.5}}>
    {children}
  </div>
);

const Tip=({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(
    <div style={{background:"#0f172a",color:"#fff",padding:"10px 14px",borderRadius:8,fontSize:11}}>
      <div style={{fontWeight:700,marginBottom:4,color:"#94a3b8"}}>{label}</div>
      {payload.map((p,i)=><div key={i} style={{color:p.color}}>{p.name}: {typeof p.value==='number'?fmt2(p.value):p.value}</div>)}
    </div>
  );
};

const MAR26_TABS=["Overview","By Category","Provider Perf.","Payment Methods","Daily Trends","Deferred Analysis"];

function March2026Dashboard(){
  const [tab,setTab]=useState(0);
  const k=march26;
  return(
    <div style={{background:"#f8fafc"}}>
      <div style={{background:"linear-gradient(135deg,#0f172a 0%,#1e293b 60%,#0f766e 100%)",padding:"18px 22px"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:4}}>
          <div style={{width:30,height:30,borderRadius:8,background:TEAL_MID,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:"#fff",fontSize:14}}>R</div>
          <span style={{color:"#fff",fontWeight:800,fontSize:15}}>RevitalyzeMD Analytics Dashboard</span>
        </div>
        <div style={{color:"#5eead4",fontSize:12,marginLeft:42}}>March 2026 Revenue Verification | 22 Business Days | 3/2 – 3/27</div>
      </div>

      <div style={{background:"#fff",borderBottom:"1px solid #e2e8f0",padding:"0 18px",display:"flex",gap:2,overflowX:"auto"}}>
        {MAR26_TABS.map((t,i)=>(
          <button key={t} onClick={()=>setTab(i)}
            style={{padding:"9px 13px",border:"none",borderBottom:`2px solid ${tab===i?TEAL:"transparent"}`,
              background:"transparent",color:tab===i?TEAL:MUTED,fontWeight:tab===i?700:500,
              fontSize:12,cursor:"pointer",whiteSpace:"nowrap"}}>
            {t}
          </button>
        ))}
      </div>

      <div style={{padding:18}}>
        {/* OVERVIEW */}
        {tab===0&&(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(138px,1fr))",gap:10}}>
              <KPICard label="Net Revenue" value={fmt(k.netRevenue)} sub="22 business days" badge="✓ Verified"/>
              <KPICard label="Total Payments" value={fmt(k.totalPayments)} accent="#1d4ed8"/>
              <KPICard label="Gross Charges" value={fmt(k.grossCharges)} accent="#7c3aed"/>
              <KPICard label="Discount Rate" value={`${k.discountRate}%`} accent={GOLD}/>
              <KPICard label="Unique Patients" value={k.uniquePatients} accent="#be185d"/>
              <KPICard label="Transactions" value={k.transactions.toLocaleString()} accent="#c2410c"/>
              <KPICard label="Current" value={fmt(k.currentPayments)} sub="59.6%" accent="#15803d"/>
              <KPICard label="Deferred" value={fmt(k.deferredPayments)} sub="40.4%" accent="#6366f1"/>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Current vs. Deferred Payments</SectionHeader>
              <div style={{display:"flex",gap:4,height:30,marginBottom:8}}>
                <div style={{background:TEAL,borderRadius:"6px 0 0 6px",flex:"59.6",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>
                  Current {fmt(k.currentPayments)} (59.6%)
                </div>
                <div style={{background:"#7c3aed",borderRadius:"0 6px 6px 0",flex:"40.4",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>
                  Deferred {fmt(k.deferredPayments)} (40.4%)
                </div>
              </div>
              <div style={{fontSize:11,color:"#15803d",fontWeight:600,background:"#dcfce7",padding:"5px 10px",borderRadius:6}}>
                ✓ DIFFERENCE = $0.00 — Current + Deferred = Total Payments across all 22 daily columns
              </div>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Weekly Revenue Summary</SectionHeader>
              <ResponsiveContainer width="100%" height={190}>
                <ComposedChart data={weeklyData} margin={{left:0,right:10}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis dataKey="week" tick={{fontSize:11}}/>
                  <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                  <Tooltip content={<Tip/>}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[4,4,0,0]}/>
                  <Bar dataKey="pay" name="Payments" fill="#1d4ed8" radius={[4,4,0,0]}/>
                  <Line dataKey="avg" name="Avg Daily" stroke={GOLD} strokeWidth={2} dot={{r:4}} type="monotone"/>
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* BY CATEGORY */}
        {tab===1&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Net Revenue by Category</SectionHeader>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categories} layout="vertical" margin={{left:82}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis type="number" tickFormatter={fmtK} tick={{fontSize:10}}/>
                  <YAxis type="category" dataKey="name" tick={{fontSize:11}} width={84}/>
                  <Tooltip content={<Tip/>}/>
                  <Bar dataKey="nr" name="Net Revenue" radius={[0,4,4,0]}>
                    {categories.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Category Mix</SectionHeader>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categories} dataKey="nr" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={38}>
                    {categories.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                  </Pie>
                  <Tooltip formatter={v=>fmt2(v)}/>
                </PieChart>
              </ResponsiveContainer>
              {categories.map((c,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"3px 0",borderBottom:"1px solid #f1f5f9"}}>
                  <span style={{display:"flex",alignItems:"center",gap:5}}>
                    <span style={{width:9,height:9,borderRadius:2,background:COLORS[i],display:"inline-block"}}/>
                    {c.name}
                  </span>
                  <span><b style={{color:TEAL}}>{fmt2(c.nr)}</b> <span style={{color:MUTED}}>({c.pct}%)</span></span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROVIDER PERFORMANCE */}
        {tab===2&&(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Revenue by Provider</SectionHeader>
              <ResponsiveContainer width="100%" height={210}>
                <BarChart data={providers} margin={{left:0,right:10}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis dataKey="name" tick={{fontSize:10}} angle={-10} textAnchor="end" height={45}/>
                  <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                  <Tooltip content={<Tip/>}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[4,4,0,0]}/>
                  <Bar dataKey="pay" name="Payments" fill="#1d4ed8" radius={[4,4,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14,overflowX:"auto"}}>
              <SectionHeader>Provider Detail</SectionHeader>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    {["Provider","Net Revenue","Payments","Patients","Txns","Rev/Patient","% Total"].map(h=>(
                      <th key={h} style={{padding:"7px 10px",textAlign:h==="Provider"?"left":"right",color:MUTED,fontWeight:700,fontSize:10,textTransform:"uppercase",borderBottom:"1px solid #e2e8f0"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {providers.map((p,i)=>{
                    const tot=providers.reduce((s,x)=>s+x.nr,0);
                    return(
                      <tr key={i} style={{borderBottom:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                        <td style={{padding:"7px 10px",fontWeight:600}}>{p.name}</td>
                        <td style={{padding:"7px 10px",textAlign:"right",color:TEAL,fontWeight:700}}>{fmt2(p.nr)}</td>
                        <td style={{padding:"7px 10px",textAlign:"right"}}>{fmt2(p.pay)}</td>
                        <td style={{padding:"7px 10px",textAlign:"right"}}>{p.patients}</td>
                        <td style={{padding:"7px 10px",textAlign:"right"}}>{p.txns.toLocaleString()}</td>
                        <td style={{padding:"7px 10px",textAlign:"right",color:GOLD,fontWeight:600}}>{fmt2(p.revPt)}</td>
                        <td style={{padding:"7px 10px",textAlign:"right"}}>{(p.nr/tot*100).toFixed(1)}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PAYMENT METHODS */}
        {tab===3&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Payment Method Mix</SectionHeader>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={paymentMethods} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={45}>
                    {paymentMethods.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                  </Pie>
                  <Tooltip formatter={v=>fmt2(v)}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Current vs. Deferred by Method</SectionHeader>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={paymentMethods} layout="vertical" margin={{left:74}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis type="number" tickFormatter={fmtK} tick={{fontSize:10}}/>
                  <YAxis type="category" dataKey="name" tick={{fontSize:11}} width={76}/>
                  <Tooltip content={<Tip/>}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar dataKey="current" name="Current" stackId="a" fill={TEAL}/>
                  <Bar dataKey="deferred" name="Deferred" stackId="a" fill="#7c3aed" radius={[0,3,3,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* DAILY TRENDS */}
        {tab===4&&(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
              <SectionHeader>Daily Net Revenue & Payments — March 2026</SectionHeader>
              <ResponsiveContainer width="100%" height={230}>
                <ComposedChart data={dailyData} margin={{left:0,right:10}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis dataKey="label" tick={{fontSize:9}} angle={-45} textAnchor="end" height={50}/>
                  <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                  <Tooltip content={<Tip/>}/>
                  <Legend wrapperStyle={{fontSize:11}}/>
                  <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[3,3,0,0]}/>
                  <Line dataKey="pay" name="Payments" stroke={GOLD} strokeWidth={2} dot={false} type="monotone"/>
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Daily Patient Volume</SectionHeader>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={dailyData} margin={{left:0,right:10}}>
                    <defs>
                      <linearGradient id="ptG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TEAL} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={TEAL} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="label" tick={{fontSize:8}} angle={-45} textAnchor="end" height={44}/>
                    <YAxis tick={{fontSize:10}} width={32}/>
                    <Tooltip content={<Tip/>}/>
                    <Area dataKey="pts" name="Patients" stroke={TEAL} fill="url(#ptG)" strokeWidth={2}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Daily Transactions</SectionHeader>
                <ResponsiveContainer width="100%" height={160}>
                  <BarChart data={dailyData} margin={{left:0,right:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="label" tick={{fontSize:8}} angle={-45} textAnchor="end" height={44}/>
                    <YAxis tick={{fontSize:10}} width={32}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="txns" name="Transactions" fill="#7c3aed" radius={[2,2,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14,overflowX:"auto"}}>
              <SectionHeader>Daily Detail Table</SectionHeader>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
                <thead>
                  <tr style={{background:"#f8fafc"}}>
                    {["Date","Net Revenue","Payments","Patients","Transactions"].map(h=>(
                      <th key={h} style={{padding:"6px 10px",textAlign:h==="Date"?"left":"right",color:MUTED,fontWeight:700,fontSize:10,textTransform:"uppercase",borderBottom:"1px solid #e2e8f0"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dailyData.map((d,i)=>(
                    <tr key={i} style={{borderBottom:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                      <td style={{padding:"6px 10px",fontWeight:600}}>{d.label}</td>
                      <td style={{padding:"6px 10px",textAlign:"right",color:TEAL,fontWeight:700}}>{fmt2(d.nr)}</td>
                      <td style={{padding:"6px 10px",textAlign:"right"}}>{fmt2(d.pay)}</td>
                      <td style={{padding:"6px 10px",textAlign:"right"}}>{d.pts}</td>
                      <td style={{padding:"6px 10px",textAlign:"right"}}>{d.txns}</td>
                    </tr>
                  ))}
                  <tr style={{background:"#f0fdf4",fontWeight:700,borderTop:"2px solid #22c55e"}}>
                    <td style={{padding:"6px 10px",color:"#15803d"}}>TOTAL</td>
                    <td style={{padding:"6px 10px",textAlign:"right",color:TEAL}}>{fmt2(march26.netRevenue)}</td>
                    <td style={{padding:"6px 10px",textAlign:"right"}}>{fmt2(march26.totalPayments)}</td>
                    <td style={{padding:"6px 10px",textAlign:"right"}}>952</td>
                    <td style={{padding:"6px 10px",textAlign:"right"}}>{march26.transactions.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DEFERRED ANALYSIS */}
        {tab===5&&(
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              <KPICard label="Total Deferred" value={fmt(march26.deferredPayments)} sub="40.4% of total" accent="#7c3aed"/>
              <KPICard label="Total Current" value={fmt(march26.currentPayments)} sub="59.6% of total" accent={TEAL}/>
              <KPICard label="Verification" value="$0.00" sub="Current + Deferred = Total" badge="DIFFERENCE ✓" accent="#15803d"/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Deferred by Service Category</SectionHeader>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={deferredByCategory} layout="vertical" margin={{left:84}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis type="number" tickFormatter={fmtK} tick={{fontSize:10}}/>
                    <YAxis type="category" dataKey="name" tick={{fontSize:11}} width={86}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="amount" name="Deferred Amount" radius={[0,4,4,0]}>
                      {deferredByCategory.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Deferred Breakdown</SectionHeader>
                {deferredByCategory.map((d,i)=>(
                  <div key={i} style={{marginBottom:9}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}>
                      <span style={{fontWeight:600,display:"flex",alignItems:"center",gap:5}}>
                        <span style={{width:9,height:9,borderRadius:2,background:COLORS[i],display:"inline-block"}}/>
                        {d.name}
                      </span>
                      <span style={{color:"#7c3aed",fontWeight:700}}>{fmt2(d.amount)} <span style={{color:MUTED,fontWeight:400}}>({d.pct}%)</span></span>
                    </div>
                    <div style={{height:5,background:"#f1f5f9",borderRadius:3}}>
                      <div style={{height:5,background:COLORS[i],borderRadius:3,width:`${d.pct}%`}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── TOP-LEVEL COMPANY DASHBOARD ─────────────────────────────────
const NAV_MODULES=["💰 Finance","📈 Sales","📣 Marketing","⚙️ Operations"];
const FIN_TABS=["Overview","Monthly Trend","Mar '26 Analytics","By Category","By Provider","Payment Methods","Daily Detail"];

export default function Dashboard(){
  const [module,setModule]=useState(0);
  const [finTab,setFinTab]=useState(0);

  return(
    <div style={{fontFamily:"'Inter',system-ui,sans-serif",background:"#f1f5f9",minHeight:"100vh",color:SLATE}}>

      {/* TOP HEADER */}
      <div style={{background:SLATE,padding:"0 20px",display:"flex",alignItems:"center",justifyContent:"space-between",height:50}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:28,height:28,borderRadius:6,background:TEAL,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,color:"#fff",fontSize:13}}>R</div>
          <span style={{color:"#fff",fontWeight:800,fontSize:15}}>RevitalyzeMD</span>
          <span style={{color:"#94a3b8",fontSize:12,marginLeft:4}}>Company Dashboard</span>
        </div>
        <div style={{display:"flex",gap:3}}>
          {NAV_MODULES.map((m,i)=>(
            <button key={m} onClick={()=>setModule(i)}
              style={{padding:"5px 14px",borderRadius:20,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,
                background:module===i?TEAL:"transparent",color:module===i?"#fff":"#94a3b8"}}>
              {m}
            </button>
          ))}
        </div>
        <div style={{color:"#64748b",fontSize:11}}>Apr 5, 2026</div>
      </div>

      {/* NON-FINANCE PLACEHOLDER */}
      {module!==0&&(
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"60vh",gap:14}}>
          <div style={{fontSize:44}}>🚧</div>
          <div style={{fontSize:20,fontWeight:700}}>{NAV_MODULES[module]} Dashboard</div>
          <div style={{fontSize:13,color:MUTED}}>Coming in Phase {module+1} — data pipeline being configured</div>
          <button onClick={()=>setModule(0)} style={{marginTop:8,padding:"8px 20px",background:TEAL,color:"#fff",border:"none",borderRadius:8,cursor:"pointer",fontWeight:600}}>
            ← Back to Finance
          </button>
        </div>
      )}

      {/* FINANCE MODULE */}
      {module===0&&(
        <div style={{padding:"14px 18px",maxWidth:1400,margin:"0 auto"}}>

          {/* Finance sub-tabs */}
          <div style={{display:"flex",gap:2,marginBottom:14,background:"#e2e8f0",borderRadius:10,padding:3,overflowX:"auto",width:"fit-content"}}>
            {FIN_TABS.map((t,i)=>(
              <button key={t} onClick={()=>setFinTab(i)}
                style={{padding:"6px 13px",borderRadius:8,border:"none",cursor:"pointer",fontSize:12,fontWeight:600,whiteSpace:"nowrap",
                  background:finTab===i?"#fff":"transparent",color:finTab===i?TEAL:MUTED,
                  boxShadow:finTab===i?"0 1px 3px rgba(0,0,0,0.08)":"none"}}>
                {t}
              </button>
            ))}
          </div>

          {/* OVERVIEW */}
          {finTab===0&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(155px,1fr))",gap:10}}>
                <KPICard label="Net Revenue (Mar '26)" value={fmt(march26.netRevenue)} sub="22 business days" accent={TEAL} badge="✓ Verified"/>
                <KPICard label="Total Payments" value={fmt(march26.totalPayments)} accent="#1d4ed8"/>
                <KPICard label="Gross Charges" value={fmt(march26.grossCharges)} accent="#7c3aed"/>
                <KPICard label="Discount Rate" value={`${march26.discountRate}%`} accent={GOLD}/>
                <KPICard label="Unique Patients" value={march26.uniquePatients} accent="#be185d"/>
                <KPICard label="Transactions" value={march26.transactions.toLocaleString()} accent="#c2410c"/>
                <KPICard label="Current Payments" value={fmt(march26.currentPayments)} sub="59.6%" accent="#15803d"/>
                <KPICard label="Deferred Payments" value={fmt(march26.deferredPayments)} sub="40.4%" accent="#6366f1"/>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Current vs. Deferred — March 2026</SectionHeader>
                <div style={{display:"flex",gap:4,height:30,marginBottom:8}}>
                  <div style={{background:TEAL,borderRadius:"6px 0 0 6px",flex:"59.6",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>
                    Current {fmt(march26.currentPayments)} (59.6%)
                  </div>
                  <div style={{background:"#7c3aed",borderRadius:"0 6px 6px 0",flex:"40.4",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:11,fontWeight:700}}>
                    Deferred {fmt(march26.deferredPayments)} (40.4%)
                  </div>
                </div>
                <div style={{fontSize:11,color:"#15803d",fontWeight:600}}>✓ DIFFERENCE = $0.00 verified across all 22 daily columns</div>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Weekly Summary — March 2026</SectionHeader>
                <ResponsiveContainer width="100%" height={190}>
                  <ComposedChart data={weeklyData} margin={{left:0,right:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="week" tick={{fontSize:11}}/>
                    <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                    <Tooltip content={<Tip/>}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                    <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[4,4,0,0]}/>
                    <Bar dataKey="pay" name="Payments" fill="#1d4ed8" radius={[4,4,0,0]}/>
                    <Line dataKey="avg" name="Avg Daily" stroke={GOLD} strokeWidth={2} dot={{r:4}} type="monotone"/>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* MONTHLY TREND */}
          {finTab===1&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Monthly Net Revenue — 2025 vs. 2026 (YoY)</SectionHeader>
                <div style={{fontSize:11,color:MUTED,marginBottom:10}}>
                  2025: Full year from QBO/ModMed records · 2026: March confirmed · Jan/Feb 2026 pending import
                </div>
                <ResponsiveContainer width="100%" height={290}>
                  <BarChart data={monthlyTrend} margin={{left:0,right:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="month" tick={{fontSize:11}}/>
                    <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={58}/>
                    <Tooltip content={<Tip/>}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                    <Bar dataKey="2025" name="2025" fill="#94a3b8" radius={[3,3,0,0]}/>
                    <Bar dataKey="2026" name="2026" fill={TEAL} radius={[3,3,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14,overflowX:"auto"}}>
                <SectionHeader>Year-over-Year Detail</SectionHeader>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                  <thead>
                    <tr style={{background:"#f8fafc"}}>
                      {["Month","2025 Net Revenue","2026 Net Revenue","YoY Change"].map(h=>(
                        <th key={h} style={{padding:"7px 12px",textAlign:h==="Month"?"left":"right",color:MUTED,fontWeight:700,fontSize:10,textTransform:"uppercase",borderBottom:"1px solid #e2e8f0"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyTrend.map((r,i)=>{
                      const yoy=r["2025"]&&r["2026"]?((r["2026"]-r["2025"])/r["2025"]*100).toFixed(1):null;
                      return(
                        <tr key={i} style={{borderBottom:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                          <td style={{padding:"7px 12px",fontWeight:600}}>{MONTHS[i]}</td>
                          <td style={{padding:"7px 12px",textAlign:"right"}}>{r["2025"]?fmt2(r["2025"]):"—"}</td>
                          <td style={{padding:"7px 12px",textAlign:"right",color:TEAL,fontWeight:r["2026"]?700:400}}>{r["2026"]?fmt2(r["2026"]):"pending"}</td>
                          <td style={{padding:"7px 12px",textAlign:"right",color:yoy>0?"#15803d":yoy<0?"#dc2626":MUTED,fontWeight:600}}>
                            {yoy?`${yoy>0?"+":""}${yoy}%`:"—"}
                          </td>
                        </tr>
                      );
                    })}
                    <tr style={{background:"#f0fdf4",fontWeight:700,borderTop:"2px solid #22c55e"}}>
                      <td style={{padding:"7px 12px",color:"#15803d"}}>2025 Total</td>
                      <td style={{padding:"7px 12px",textAlign:"right",color:TEAL}}>{fmt2(monthlyTrend.reduce((s,r)=>s+(r["2025"]||0),0))}</td>
                      <td style={{padding:"7px 12px",textAlign:"right",color:TEAL}}>{fmt2(march26.netRevenue)} (Mar only)</td>
                      <td style={{padding:"7px 12px",textAlign:"right"}}>—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MAR '26 ANALYTICS — embedded full dashboard */}
          {finTab===2&&(
            <div style={{border:"1px solid #e2e8f0",borderRadius:12,overflow:"hidden"}}>
              <March2026Dashboard/>
            </div>
          )}

          {/* BY CATEGORY */}
          {finTab===3&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Revenue by Service Category — March 2026</SectionHeader>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={categories} layout="vertical" margin={{left:82}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis type="number" tickFormatter={fmtK} tick={{fontSize:10}}/>
                    <YAxis type="category" dataKey="name" tick={{fontSize:11}} width={84}/>
                    <Tooltip content={<Tip/>}/>
                    <Bar dataKey="nr" name="Net Revenue" radius={[0,4,4,0]}>
                      {categories.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Category Mix</SectionHeader>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={categories} dataKey="nr" nameKey="name" cx="50%" cy="50%" outerRadius={85} innerRadius={38}>
                      {categories.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                    </Pie>
                    <Tooltip formatter={v=>fmt2(v)}/>
                  </PieChart>
                </ResponsiveContainer>
                {categories.map((c,i)=>(
                  <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:11,padding:"3px 0",borderBottom:"1px solid #f1f5f9"}}>
                    <span style={{display:"flex",alignItems:"center",gap:5}}>
                      <span style={{width:9,height:9,borderRadius:2,background:COLORS[i],display:"inline-block"}}/>
                      {c.name}
                    </span>
                    <span><b style={{color:TEAL}}>{fmt2(c.nr)}</b> <span style={{color:MUTED}}>({c.pct}%)</span></span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BY PROVIDER */}
          {finTab===4&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Revenue by Provider — March 2026</SectionHeader>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={providers} margin={{left:0,right:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="name" tick={{fontSize:10}} angle={-10} textAnchor="end" height={45}/>
                    <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                    <Tooltip content={<Tip/>}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                    <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[4,4,0,0]}/>
                    <Bar dataKey="pay" name="Payments" fill="#1d4ed8" radius={[4,4,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14,overflowX:"auto"}}>
                <SectionHeader>Provider Detail</SectionHeader>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                  <thead>
                    <tr style={{background:"#f8fafc"}}>
                      {["Provider","Net Revenue","Payments","Patients","Txns","Rev/Patient","% Total"].map(h=>(
                        <th key={h} style={{padding:"7px 10px",textAlign:h==="Provider"?"left":"right",color:MUTED,fontWeight:700,fontSize:10,textTransform:"uppercase",borderBottom:"1px solid #e2e8f0"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {providers.map((p,i)=>{
                      const tot=providers.reduce((s,x)=>s+x.nr,0);
                      return(
                        <tr key={i} style={{borderBottom:"1px solid #f1f5f9",background:i%2===0?"#fff":"#fafafa"}}>
                          <td style={{padding:"7px 10px",fontWeight:600}}>{p.name}</td>
                          <td style={{padding:"7px 10px",textAlign:"right",color:TEAL,fontWeight:700}}>{fmt2(p.nr)}</td>
                          <td style={{padding:"7px 10px",textAlign:"right"}}>{fmt2(p.pay)}</td>
                          <td style={{padding:"7px 10px",textAlign:"right"}}>{p.patients}</td>
                          <td style={{padding:"7px 10px",textAlign:"right"}}>{p.txns.toLocaleString()}</td>
                          <td style={{padding:"7px 10px",textAlign:"right",color:GOLD,fontWeight:600}}>{fmt2(p.revPt)}</td>
                          <td style={{padding:"7px 10px",textAlign:"right"}}>{(p.nr/tot*100).toFixed(1)}%</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* PAYMENT METHODS */}
          {finTab===5&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Payment Method Mix</SectionHeader>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={paymentMethods} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={100} innerRadius={45}>
                      {paymentMethods.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                    </Pie>
                    <Tooltip formatter={v=>fmt2(v)}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Current vs. Deferred by Method</SectionHeader>
                {paymentMethods.map((p,i)=>(
                  <div key={i} style={{marginBottom:9}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3}}>
                      <span style={{fontWeight:600,display:"flex",alignItems:"center",gap:5}}>
                        <span style={{width:9,height:9,borderRadius:2,background:COLORS[i],display:"inline-block"}}/>
                        {p.name}
                      </span>
                      <span style={{color:TEAL,fontWeight:700}}>{fmt2(p.total)} <span style={{color:MUTED,fontWeight:400}}>({p.pct}%)</span></span>
                    </div>
                    <div style={{height:5,background:"#f1f5f9",borderRadius:3}}>
                      <div style={{height:5,background:COLORS[i],borderRadius:3,width:`${p.pct}%`}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DAILY DETAIL */}
          {finTab===6&&(
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Daily Revenue & Payments — March 2026</SectionHeader>
                <ResponsiveContainer width="100%" height={230}>
                  <ComposedChart data={dailyData} margin={{left:0,right:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="label" tick={{fontSize:9}} angle={-45} textAnchor="end" height={50}/>
                    <YAxis tickFormatter={fmtK} tick={{fontSize:10}} width={52}/>
                    <Tooltip content={<Tip/>}/>
                    <Legend wrapperStyle={{fontSize:11}}/>
                    <Bar dataKey="nr" name="Net Revenue" fill={TEAL} radius={[3,3,0,0]}/>
                    <Line dataKey="pay" name="Payments" stroke={GOLD} strokeWidth={2} dot={false} type="monotone"/>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div style={{background:"#fff",borderRadius:10,border:"1px solid #e2e8f0",padding:14}}>
                <SectionHeader>Daily Patient Volume</SectionHeader>
                <ResponsiveContainer width="100%" height={160}>
                  <AreaChart data={dailyData} margin={{left:0,right:10}}>
                    <defs>
                      <linearGradient id="aG" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={TEAL} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={TEAL} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                    <XAxis dataKey="label" tick={{fontSize:9}} angle={-45} textAnchor="end" height={44}/>
                    <YAxis tick={{fontSize:10}} width={32}/>
                    <Tooltip content={<Tip/>}/>
                    <Area dataKey="pts" name="Patients" stroke={TEAL} fill="url(#aG)" strokeWidth={2}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
