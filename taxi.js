
    const  waitingQueue =[];
    const  Taxis= [ 
      { id: 1, position: 5, available: true, timeRemaining: 0, totalRides: 0 }, 
      { id: 2, position: 12, available: true, timeRemaining: 0, totalRides: 0 }, 
      { id: 3, position: 20, available: true, timeRemaining: 0, totalRides: 0 },
      { id: 4, position: 20, available: false, timeRemaining: 0, totalRides: 0 }
    ];
     const Requests= [ 
      { reqId: 1, position: 10, duration: 3, time: 0 }, 
      { reqId: 2, position: 3, duration: 4, time: 2 }, 
      { reqId: 3, position: 18, duration: 2, time: 4 }, 
      { reqId: 4, position: 7, duration: 5, time: 5 } 
    ];




//  partie B
function calculerDistances(Taxis, Requests) {
  let distances = [];

  for (let i = 0; i < Taxis.length; i++) {
    for (let j = 0; j < Requests.length; j++) {
      const d = Math.abs(Taxis[i].position - Requests[j].position);
      distances.push({
        idTaxi: Taxis[i].id,
        idRequest: Requests[j].reqId,
        Dis: d
      });
    }
  }

  log(" Toutes les distances :", distances);

  const plusProche = distances.reduce((min, curr) => (curr.Dis < min.Dis ? curr : min), distances[0]);
  log(" La distance la plus proche est :", plusProche);
}
calculerDistances(Taxis, Requests);

//partie C
function assignerCourse(taxi, req) {
  taxi.available = false;
  taxi.timeRemaining = req.duration;
  taxi.totalRides += 1;
  taxi.position = req.position;
}


// partie d


function traiterDemande(req, Taxis, waitingQueue) {
  let taxiDisponible = Taxis.find(t => t.available);
  if (taxiDisponible) {
    const dist = Math.abs(taxiDisponible.position - req.position);
    assignerCourse(taxiDisponible, req);
    log(`→ Request ${req.reqId} at position ${req.position} → Taxi ${taxiDisponible.id} assigned (distance: ${dist})`);
  } else {
    waitingQueue.push(req);
    log(`→ Request ${req.reqId} at position ${req.position} → all taxis busy → added to queue.`);
  }
}


// partie E
function simulerUneMinute(Taxis, waitingQueue) {
  for (let taxi of Taxis) {
    if (!taxi.available && taxi.timeRemaining > 0) {
      taxi.timeRemaining--;
      if (taxi.timeRemaining === 0) {
        taxi.available = true;
        log(`→ Taxi ${taxi.id} finished ride`);
        if (waitingQueue.length > 0) {
          const req = waitingQueue.shift();
          const dist = Math.abs(taxi.position - req.position);
          assignerCourse(taxi, req);
          log(`→ Taxi ${taxi.id} takes Request ${req.reqId} from queue (distance: ${dist})`);
        }
      }
    }
  }
}





function afficherStatistiques(Taxis, minute) {
  log(`Minute ${minute}: All rides completed.`);
  log("--- Final Report ---");

  let totalRides = 0;
  for (let taxi of Taxis) {
    log(`Taxi ${taxi.id}: ${taxi.totalRides} rides, position ${taxi.position}`);
    totalRides += taxi.totalRides;
  }

  log(`Total rides: ${totalRides}`);
}


function lancerSimulation() {

  calculerDistances(Taxis, Requests); // Partie B

  let minute = 0;
  while (minute <= 10) {
    log(`Minute ${minute}:`);

    for (let req of Requests) {
      if (req.time === minute) {
        traiterDemande(req, Taxis, waitingQueue); // Partie D
      }
    }

    simulerUneMinute(Taxis, waitingQueue); // Partie D
    minute++;
  }

  afficherStatistiques(Taxis, minute); // Partie E
}


function log(message) {
  const logDiv = document.getElementById("log");
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
}


