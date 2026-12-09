var n=e=>new Intl.DateTimeFormat("en",{timeZoneName:"short",timeZone:e.timeZoneId}).formatToParts(new Date(e.toInstant().toString())).filter(t=>t.type==="timeZoneName")[0].value;export{n as t};
