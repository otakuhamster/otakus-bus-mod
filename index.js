/* Otaku's Bus Mod. Original vehicle definitions.
 * Uses only Subway Builder's exposed registration API. No separate simulation,
 * store patch, game file patch, recurring dispatch loop or budget manipulation.
 */
(() => {
  "use strict";
  const VERSION = "1.0.0";
  const TAG = "[Otaku's Bus Mod]";
  const PREFIX = "mtb-";

  // All numerical values below are gameplay design estimates, not vehicle OEM
  // specifications. Speeds are physical vehicle caps; native street-running
  // tracks use the game's road speed and intersection logic in addition.
  const vehicles = [
    {key:"shuttle",name:"Shuttle Bus",description:"A Ford E-350-inspired compact bus for neighborhood routes, circulators and feeder services.",length:7.5,width:2.3,seats:16,capacity:25,kmh:55,localKmh:25,accel:1.15,brake:1.45,lateral:0.9,radius:9,stationRadius:20,slope:10,doors:1,dwell:8,turn:25,price:105000,hour:40,carHour:8,track:1,stop:2500,maint:0,stopMaint:500,vehicleMaintHour:7,cars:1,color:"#2b9a80"},
    {key:"city",name:"Standard Bus",description:"A Gillig BRT-inspired rigid city bus for frequent local and crosstown service.",length:12,width:2.55,seats:40,capacity:75,kmh:70,localKmh:30,accel:1.0,brake:1.4,lateral:0.85,radius:12,stationRadius:30,slope:9,doors:2,dwell:12,turn:35,price:575000,hour:50,carHour:14,track:1,stop:4500,maint:0,stopMaint:1000,vehicleMaintHour:18,cars:1,color:"#377db9"},
    {key:"articulated",name:"Articulated Bus",description:"A New Flyer Xcelsior-inspired articulated street bus for busy local routes.",length:18,width:2.55,seats:52,capacity:110,kmh:70,localKmh:28,accel:0.85,brake:1.3,lateral:0.75,radius:13,stationRadius:35,slope:8,doors:3,dwell:15,turn:45,price:950000,hour:58,carHour:22,track:1,stop:4500,maint:0,stopMaint:1500,vehicleMaintHour:28,cars:2,color:"#ba7540"},
    {key:"brt",name:"Articulated BRT",description:"An articulated rapid-transit bus. Designed for busways and arterial corridors with frequent service.",length:18.5,width:2.55,seats:52,capacity:125,kmh:85,localKmh:35,accel:1.05,brake:1.4,lateral:0.9,radius:15,stationRadius:40,slope:8,doors:4,dwell:15,turn:35,price:1050000,hour:62,carHour:23,track:450,stop:35000,maint:8,stopMaint:15000,vehicleMaintHour:32,cars:2,color:"#b94b49"},
    {key:"brt-standard",name:"BRT",description:"A rigid 40-foot Gillig BRT-inspired rapid-transit bus. Designed for busways and arterial corridors with frequent service.",length:12.2,width:2.55,seats:40,capacity:80,kmh:85,localKmh:35,accel:1.05,brake:1.4,lateral:0.9,radius:15,stationRadius:40,slope:8,doors:2,dwell:12,turn:35,price:650000,hour:62,carHour:23,track:450,stop:35000,maint:8,stopMaint:15000,vehicleMaintHour:22,cars:1,color:"#b94b49"},
    {key:"trolley",name:"Trolleybus",description:"A New Flyer Xcelsior-inspired electric city bus using wired corridors. Native catenary appearance represents trolley wires.",length:12,width:2.55,seats:36,capacity:78,kmh:65,localKmh:30,accel:1.2,brake:1.45,lateral:0.85,radius:12,stationRadius:30,slope:10,doors:3,dwell:12,turn:35,price:1100000,hour:48,carHour:12,track:1100,stop:4500,maint:18,stopMaint:1800,vehicleMaintHour:25,cars:1,color:"#7665b5"},
    {key:"coach",name:"Coach Bus",description:"Seated-only express and intercity service. Use road corridors or dedicated busways supported by the native tools.",length:13.5,width:2.55,seats:54,capacity:54,kmh:100,localKmh:25,accel:0.7,brake:1.2,lateral:0.7,radius:14,stationRadius:35,slope:8,doors:1,dwell:15,turn:60,price:650000,hour:61,carHour:20,track:1,stop:4500,maint:0,stopMaint:2500,vehicleMaintHour:20,cars:1,color:"#667686"}
  ];

  // Additional modes use the same native registration contract. Non-bus modes
  // have isolated guideways; ferry and gondola are not emulated as trains.
  const extend = (base, overrides) => ({...vehicles.find(v=>v.key===base),...overrides});
  vehicles.push(
    extend("trolley",{key:"trolley-articulated",name:"Articulated Trolleybus",description:"60-foot New Flyer-inspired electric trolleybus.",length:18.3,seats:48,capacity:120,cars:2,doors:4,price:1600000,vehicleMaintHour:35}),
    extend("city",{key:"double-decker",name:"Double-Decker Bus",description:"High-capacity commuter bus inspired by the Enviro500.",length:13,seats:80,capacity:100,price:1000000,vehicleMaintHour:25,dwell:15}),
    extend("city",{key:"electric",name:"Battery-Electric Bus",description:"New Flyer XE40-inspired electric bus; charging is abstracted into operating costs.",price:950000,hour:42,vehicleMaintHour:14}),
    extend("city",{key:"small-transit",name:"30-Foot Transit Bus",description:"Short Gillig-style low-floor transit bus.",length:9.1,seats:28,capacity:45,price:425000,vehicleMaintHour:14}),
    extend("brt",{key:"brt-biarticulated",name:"Bi-Articulated BRT",description:"Three-section high-capacity rapid transit bus.",length:24,seats:66,capacity:162,cars:3,doors:6,price:1500000,vehicleMaintHour:42,radius:18}),
    extend("city",{key:"streetcar",name:"Streetcar",description:"Modern street-running rail vehicle on dedicated rail track.",family:"rail",length:24,seats:48,capacity:150,cars:3,doors:6,price:4500000,track:12000,stop:250000,maint:30,stopMaint:18000,vehicleMaintHour:55,kmh:55,dwell:20}),
    extend("city",{key:"light-rail",name:"Light Rail",description:"High-capacity light rail on dedicated track.",family:"rail",length:30,seats:72,capacity:210,cars:3,doors:6,price:5500000,track:18000,stop:600000,maint:45,stopMaint:35000,vehicleMaintHour:65,kmh:90,dwell:25,radius:25}),
    extend("city",{key:"people-mover",name:"Automated People Mover",description:"Dedicated guideway shuttle; automation is conceptual, using native train operations.",family:"guideway",length:24,seats:48,capacity:150,cars:2,doors:4,price:6000000,track:22000,stop:1500000,maint:55,stopMaint:65000,vehicleMaintHour:60,kmh:65,dwell:20}),
    extend("city",{key:"monorail",name:"Monorail",description:"Dedicated guideway proxy using native rail rendering; not a custom beam model.",family:"guideway",length:36,seats:72,capacity:240,cars:3,doors:6,price:9000000,track:30000,stop:2000000,maint:65,stopMaint:80000,vehicleMaintHour:80,kmh:80,dwell:25})
  );

  // The native API couples vehicle and track registrations. These two
  // construction presets are therefore also visible as vehicle choices.
  vehicles.push(
    extend("city",{key:"bus-lane",name:"Bus Lane",description:"Dedicated bus lane construction preset; also a standard bus vehicle proxy.",track:75,maint:2,kmh:55}),
    extend("city",{key:"busway",name:"Busway",description:"Exclusive busway construction preset; also a standard bus vehicle proxy.",track:1500,maint:12,kmh:80,stop:35000,stopMaint:15000,platform:true})
  );
  // Keep legacy BRT track IDs and costs for existing saves.
  const id = key => PREFIX + key;
  const allIds = vehicles.map(v=>id(v.key));
  const roadIds = vehicles.filter(v=>!v.family).map(v=>id(v.key));
  const wiredIds = roadIds.filter(x=>x.startsWith(id("trolley")));
  const sharedRoadIds = [id("city"),...roadIds.filter(x=>x!==id("city")&&!wiredIds.includes(x))];
  const compatibleFor = key => {
    const v=vehicles.find(v=>v.key===key);
    if(v.family) return [id(key)];
    return key.startsWith("trolley")?[id(key),...wiredIds.filter(x=>x!==id(key)),...sharedRoadIds]:[...sharedRoadIds];
  };
  const mps = kmh => Math.round(kmh / 3.6 * 1000) / 1000;

  function definition(v, buffer, structural) {
    const maxSpeed = mps(v.kmh);
    const accelerationCurve = {
      a0:v.accel, a1:Math.round(v.accel*0.55*1000)/1000,
      v1:Math.round(maxSpeed*0.45*1000)/1000,
      v2:Math.round(maxSpeed*0.85*1000)/1000, exponent:2
    };
    // All ordinary bus modes have identical, symmetric track/station
    // compatibility. Native yards use the ordinary track compatibility check,
    // so the same depot approach and berths can serve all ordinary types.
    // Trolleybuses can use ordinary roads; wired track excludes other modes.
    const compatible = compatibleFor(v.key);
    const brt = v.key.startsWith("brt");
    const cars = v.cars;

    const wired = v.key.startsWith("trolley");
    const bus = !v.family;
    return {
      id:id(v.key), name:v.name, description:v.description,
      stats:{
        maxAcceleration:v.accel, accelerationCurve, maxDeceleration:v.brake,
        maxSpeed, maxSpeedLocalStation:mps(v.localKmh), crossoverSpeed:mps(15),
        capacityPerCar:Math.ceil(v.capacity/cars), seatsPerCar:Math.ceil(v.seats/cars), doorsPerCarPerSide:Math.ceil(v.doors/cars),
        carLength:v.length/cars, trainWidth:v.width, minCars:cars, maxCars:cars, carsPerCarSet:cars,
        carCost:v.price/cars,
        minStationLength:(brt||v.platform)?60:v.length+buffer,
        // BRT platforms target two 60-foot buses; other modes may use shared long platforms.
        maxStationLength:(brt||v.platform)?75:Math.max(75,v.length+buffer),
        baseTrackCost:v.track, baseStationCost:v.stop,
        trainOperationalCostPerHour:v.hour, carOperationalCostPerHour:(v.carHour+v.vehicleMaintHour)/cars,
        stopTimeSeconds:v.dwell, turnaroundTimeSeconds:v.turn,
        maxLateralAcceleration:v.lateral, maxCantMm:bus?0:100, maxCantDeficiencyMm:bus?40:75,
        parallelTrackSpacing:3.5, trackClearance:0.45,
        minTurnRadius:v.radius, minStationTurnRadius:v.stationRadius,
        maxSlopePercentage:v.slope, trackMaintenanceCostPerMeter:v.maint,
        stationMaintenanceCostPerYear:v.stopMaint,
        tphLimit:bus?240:40,
        scissorsCrossoverCost:bus?1:50000
      },
      compatibleTrackTypes:[...compatible],
      compatibleStationTrackTypes:[...compatible],
      allowAtGradeRoadCrossing:bus||v.family==="rail", allowGradeCrossing:bus||v.family==="rail",
      gradeCrossingBaseCost:bus?(brt?5000:1):30000,
      gradeCrossingMaintenancePerDay:bus?(brt?5:0):20,
      // These tune native intersection constraints; they do not create a
      // separate all-way-stop/yield/traffic light simulation.
      gradeCrossingTphLimit:{highway:null,major:bus?240:36,medium:bus?240:48,minor:bus?240:60},
      elevationMultipliers:bus?{AT_GRADE:1,ELEVATED:structural.elevated/v.track,UNDERGROUND:structural.underground/v.track}:{AT_GRADE:1,ELEVATED:3,UNDERGROUND:8},
      portalCost:bus?structural.portal:2500000,rampCost:bus?structural.ramp:600000,maxOverpassSpan:40,
      appearance:{color:v.color,...((wired||v.family==="rail")?{catenary:true}:{})}
    };
  }

  const stops = [
    {id:id("stop"),name:"Local Bus Stop",description:"Curbside passenger stop with a neighborhood walking catchment.",catchmentOverride:480,transferRadiusMultiplier:0.8,extraDwellTime:0,color:"#2b9a80"},
    {id:id("brt-platform"),name:"BRT Platform",description:"G Line-inspired rapid bus boarding area; use Busway or legacy BRT track for a 60–75 m platform sized for two articulated buses.",catchmentOverride:720,transferRadiusMultiplier:1,extraDwellTime:0,color:"#b94b49"},
    {id:id("interchange"),name:"Transit Center",description:"Transfer hub for bus and rail passengers. Use the native station grouping tools.",catchmentOverride:900,transferRadiusMultiplier:1.2,extraDwellTime:0,color:"#377db9"},
    {id:id("coach-terminal"),name:"Coach Terminal",description:"Regional bus terminal; longer passenger dwell and access catchment.",catchmentOverride:1200,transferRadiusMultiplier:1.1,extraDwellTime:0,color:"#667686"}
  ];

  stops.push(
    {id:id("sheltered-stop"),name:"Sheltered Bus Stop",description:"Neighborhood shelter with seating and lighting.",catchmentOverride:540,transferRadiusMultiplier:0.9,extraDwellTime:0,color:"#498d80"},
    {id:id("express-stop"),name:"Express Bus Stop",description:"Limited-stop commuter boarding area.",catchmentOverride:660,transferRadiusMultiplier:1,extraDwellTime:0,color:"#667686"},
    {id:id("regional-hub"),name:"Regional Transit Hub",description:"Major multimodal transfer center; group platforms using native tools.",catchmentOverride:1200,transferRadiusMultiplier:1.3,extraDwellTime:0,color:"#335c91"},
    {id:id("streetcar-stop"),name:"Streetcar Stop",description:"Street-level rail boarding area.",catchmentOverride:540,transferRadiusMultiplier:0.9,extraDwellTime:0,color:"#ba7540"},
    {id:id("light-rail-station"),name:"Light Rail Station",description:"Dedicated light rail platform.",catchmentOverride:780,transferRadiusMultiplier:1.1,extraDwellTime:0,color:"#377db9"},
    {id:id("guideway-station"),name:"Guideway Station",description:"People mover or monorail boarding area.",catchmentOverride:660,transferRadiusMultiplier:1,extraDwellTime:0,color:"#7665b5"}
  );

  // Use a readable native rail definition when available. Otherwise use
  // explicit planning estimates; never multiply the $1 road by a tiny factor.
  function structuralCosts(api){
    const fallback={elevated:60000,underground:150000,portal:2500000,ramp:600000,source:"planning estimates"};
    const valid=x=>Number.isFinite(x)&&x>0;
    let candidates=[];
    try {
      const raw=api.trains.getTrainTypes?.() ?? api.trains.getAllTrainTypes?.();
      if(raw) candidates=Array.isArray(raw)?raw:raw instanceof Map?[...raw.values()]:Object.values(raw);
    }catch{}
    for(const key of ["subway","metro","heavy-rail","heavyRail","standard"]){try{const d=api.trains.getTrainType(key);if(d)candidates.push(d)}catch{}}
    for(let d of candidates){
      if(typeof d==="string"){try{d=api.trains.getTrainType(d)}catch{continue}}
      if(!d||String(d.id).startsWith(PREFIX)||!/subway|metro|heavy.?rail/i.test(String(d.id)+" "+String(d.name)))continue;
      const base=d.stats?.baseTrackCost, e=d.elevationMultipliers?.ELEVATED, u=d.elevationMultipliers?.UNDERGROUND;
      if(!valid(base)||!valid(e)||!valid(u))continue;
      return {elevated:base*e,underground:base*u,portal:valid(d.portalCost)?d.portalCost:fallback.portal,ramp:valid(d.rampCost)?d.rampCost:fallback.ramp,source:d.id};
    }
    return fallback;
  }
  let attempts=0;
  function initialize(){
    const api=window.SubwayBuilderAPI;
    if(!api?.trains?.registerTrainType || !api?.trains?.getTrainType){
      if(++attempts<100)setTimeout(initialize,300);
      else console.error(TAG,"Train registration API not found.");
      return;
    }
    const report={version:VERSION,apiVersion:api.version||null,nativeTrainModes:[],nativeStationTypes:[],failures:[],legacySimulator:false,sharedRoadNetwork:{defaultTrackType:id("city"),constructionPresets:{normal:id("city"),lane:id("bus-lane"),busway:id("busway")},compatibleModes:[...sharedRoadIds],exclusiveWiredTrack:id("trolley"),trolleyCompatibleTracks:compatibleFor("trolley")}};
    const structural=structuralCosts(api);
    report.structuralCosts=structural;
    let buffer=4;
    // Base platform buffer can differ in a game modified by other mods.
    try{const rules=api.utils?.getConstants?.();const b=rules?.RULES?.STATION_LENGTH_BUFFER??rules?.STATION_LENGTH_BUFFER;if(Number.isFinite(b)&&b>=0&&b<=20)buffer=b}catch{}
    for(const v of vehicles){
      try{
        const d=definition(v,buffer,structural);
        api.trains.registerTrainType(d);
        const actual=api.trains.getTrainType(d.id);
        if(!actual||actual.stats?.capacityPerCar!==d.stats.capacityPerCar||actual.stats?.minCars!==d.stats.minCars||actual.stats?.maxCars!==d.stats.maxCars||actual.stats?.minStationLength!==d.stats.minStationLength||actual.stats?.maxStationLength!==d.stats.maxStationLength||actual.stats?.carOperationalCostPerHour!==d.stats.carOperationalCostPerHour||actual.stats?.stationMaintenanceCostPerYear!==d.stats.stationMaintenanceCostPerYear||actual.allowAtGradeRoadCrossing!==d.allowAtGradeRoadCrossing||JSON.stringify(actual.compatibleTrackTypes)!==JSON.stringify(d.compatibleTrackTypes)||JSON.stringify(actual.compatibleStationTrackTypes)!==JSON.stringify(d.compatibleStationTrackTypes))
          throw Error("Registration did not read back the expected definition");
        report.nativeTrainModes.push({id:d.id,name:d.name,capacity:actual.stats.capacityPerCar*v.cars,seats:actual.stats.seatsPerCar*v.cars,vehicleLength:actual.stats.carLength*v.cars,cars:v.cars,vehiclePrice:v.price,vehicleMaintenancePerOperatingHour:v.vehicleMaintHour,stationMaintenancePerYear:actual.stats.stationMaintenanceCostPerYear,minStationLength:actual.stats.minStationLength,maxStationLength:actual.stats.maxStationLength,maxSpeedKmh:v.kmh,streetRunning:!v.family,compatibleTrackTypes:[...actual.compatibleTrackTypes]});
      }catch(error){report.failures.push({id:id(v.key),error:String(error?.message||error)})}
    }
    for(const d of stops){
      try{
        if(!api.stations?.registerStationType||!api.stations?.getStationType)throw Error("Station type API unavailable");
        api.stations.registerStationType({...d});
        const actual=api.stations.getStationType(d.id);
        if(!actual||actual.catchmentOverride!==d.catchmentOverride)throw Error("Station type registration could not be verified");
        report.nativeStationTypes.push({id:d.id,name:d.name,walkCatchmentSeconds:d.catchmentOverride});
      }catch(error){report.failures.push({id:d.id,error:String(error?.message||error)})}
    }
    function getReport(){
      const result=JSON.parse(JSON.stringify(report));
      const read=name=>{try{return Array.from(api.gameState?.[name]?.()||[])}catch{return []}};
      const tracks=read("getTracks").filter(t=>allIds.includes(t.trackType));
      const routes=read("getRoutes").filter(r=>allIds.includes(r.trainType));
      const trains=read("getTrains").filter(t=>allIds.includes(t.trainType));
      const metrics=new Map(read("getLineMetrics").map(m=>[m.routeId,m]));
      const stations=read("getStations");
      const assignmentsFor=r=>Array.isArray(r.yardAssignments)?r.yardAssignments:(r.yardId?[{yardId:r.yardId,share:1}]:[]);
      const depotRoutes=new Map();
      for(const r of routes)for(const a of assignmentsFor(r)){
        if(!a?.yardId)continue;
        if(!depotRoutes.has(a.yardId))depotRoutes.set(a.yardId,[]);
        depotRoutes.get(a.yardId).push({routeId:r.id,type:r.trainType,share:a.share??null});
      }
      result.live={
        city:api.utils?.getCityCode?.()||null,
        nativeBusTracks:tracks.filter(t=>roadIds.includes(t.trackType)).length, nativeModTracks:tracks.length,
        streetRunningTracks:tracks.filter(t=>t.streetRunning).length,
        trackSample:tracks.slice(0,12).map(t=>({id:t.id,type:t.trackType,buildType:t.buildType,meters:t.length,streetRunning:!!t.streetRunning,road:t.streetRunning?.roadName||null,speedLimitKmh:Number.isFinite(t.streetRunning?.speedLimitMps)?Math.round(t.streetRunning.speedLimitMps*3.6):null})),
        nativeBusVehicles:trains.filter(t=>roadIds.includes(t.trainType)).length, nativeModVehicles:trains.length,
        depotAssignments:[...depotRoutes].map(([yardId,assigned])=>{
          const modes=[...new Set(assigned.map(r=>r.type))];
          return {yardId,assigned,modes,sharedOrdinaryBusDepot:modes.length>1&&!modes.some(m=>wiredIds.includes(m)),mixedTrolleyDepot:modes.length>1&&modes.some(m=>wiredIds.includes(m))};
        }),
        customStopTypesInUse:stations.filter(t=>stops.some(s=>s.id===t.stationType)).length,
        nativeRoutes:routes.map(r=>({id:r.id,name:r.fullName||r.bullet||r.id,type:r.trainType,yardAssignments:assignmentsFor(r),trainCount:trains.filter(t=>t.routeId===r.id).length,nativeLineMetrics:metrics.get(r.id)||null}))
      };
      return result;
    }
    window.MultimodalTransitNative={version:VERSION,getReport};
    console.info(TAG,JSON.stringify(report,null,2));
    try{
      api.ui?.showNotification?.(
        "Otaku’s Bus Mod: "+report.nativeTrainModes.length+" vehicle types, "+report.nativeStationTypes.length+" stop types"+(report.failures.length?". See console for registration errors.":"."),
        report.failures.length?"warning":"success");
    }catch{}
  }
  initialize();
})();
