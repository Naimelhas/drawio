/* Made by scripts/elements/build-element-pack.mjs: change the pack and run
 * it again rather than editing this. Each name is its own `t()` so it is
 * found to translate. */
import type { TFunction } from 'i18next'

/** The pack's group names, by group id. */
export const packGroupNames = (
    t: TFunction<'draw'>,
): Record<string, string> => ({
    furniture: t('elements.pack.groups.furniture', 'Furniture'),
    vehicles: t('elements.pack.groups.vehicles', 'Vehicles'),
    buildings: t('elements.pack.groups.buildings', 'Buildings'),
    'plants-and-trees': t(
        'elements.pack.groups.plantsAndTrees',
        'Plants and trees',
    ),
    outdoors: t('elements.pack.groups.outdoors', 'Outdoors'),
    'office-and-school': t(
        'elements.pack.groups.officeAndSchool',
        'Office and school',
    ),
    'home-and-interiors': t(
        'elements.pack.groups.homeAndInteriors',
        'Home and interiors',
    ),
    'kitchen-and-dining': t(
        'elements.pack.groups.kitchenAndDining',
        'Kitchen and dining',
    ),
    'food-and-drink': t('elements.pack.groups.foodAndDrink', 'Food and drink'),
    'tools-and-workshop': t(
        'elements.pack.groups.toolsAndWorkshop',
        'Tools and workshop',
    ),
    'health-and-emergency': t(
        'elements.pack.groups.healthAndEmergency',
        'Health and emergency',
    ),
    'people-and-poses': t(
        'elements.pack.groups.peopleAndPoses',
        'People and poses',
    ),
    animals: t('elements.pack.groups.animals', 'Animals'),
    'weather-and-space': t(
        'elements.pack.groups.weatherAndSpace',
        'Weather and space',
    ),
    'sports-and-games': t(
        'elements.pack.groups.sportsAndGames',
        'Sports and games',
    ),
    'clothing-and-personal': t(
        'elements.pack.groups.clothingAndPersonal',
        'Clothing and personal',
    ),
    'electronics-and-music': t(
        'elements.pack.groups.electronicsAndMusic',
        'Electronics and music',
    ),
    'film-and-whiteboard': t(
        'elements.pack.groups.filmAndWhiteboard',
        'Film and whiteboard',
    ),
    'props-and-everyday': t(
        'elements.pack.groups.propsAndEveryday',
        'Props and everyday',
    ),
    'safety-and-signage': t(
        'elements.pack.groups.safetyAndSignage',
        'Safety and signage',
    ),
    'baby-and-kids': t('elements.pack.groups.babyAndKids', 'Baby and kids'),
})

/** The pack's drawing names, by element id. */
export const packNames = (t: TFunction<'draw'>): Record<string, string> => ({
    'pack:furniture/dining-chair': t(
        'elements.pack.names.furniture.diningChair',
        'Dining chair',
    ),
    'pack:furniture/armchair': t(
        'elements.pack.names.furniture.armchair',
        'Armchair',
    ),
    'pack:furniture/two-seat-sofa': t(
        'elements.pack.names.furniture.twoSeatSofa',
        'Two seat sofa',
    ),
    'pack:furniture/rectangular-table': t(
        'elements.pack.names.furniture.rectangularTable',
        'Rectangular table',
    ),
    'pack:furniture/writing-desk': t(
        'elements.pack.names.furniture.writingDesk',
        'Writing desk',
    ),
    'pack:furniture/single-bed': t(
        'elements.pack.names.furniture.singleBed',
        'Single bed',
    ),
    'pack:furniture/floor-lamp': t(
        'elements.pack.names.furniture.floorLamp',
        'Floor lamp',
    ),
    'pack:furniture/bookshelf': t(
        'elements.pack.names.furniture.bookshelf',
        'Bookshelf',
    ),
    'pack:furniture/bar-stool': t(
        'elements.pack.names.furniture.barStool',
        'Bar stool',
    ),
    'pack:furniture/two-door-wardrobe': t(
        'elements.pack.names.furniture.twoDoorWardrobe',
        'Two door wardrobe',
    ),
    'pack:furniture/bathtub': t(
        'elements.pack.names.furniture.bathtub',
        'Bathtub',
    ),
    'pack:furniture/park-bench': t(
        'elements.pack.names.furniture.parkBench',
        'Park bench',
    ),
    'pack:furniture/round-dining-table': t(
        'elements.pack.names.furniture.roundDiningTable',
        'Round dining table',
    ),
    'pack:furniture/coffee-table': t(
        'elements.pack.names.furniture.coffeeTable',
        'Coffee table',
    ),
    'pack:furniture/office-swivel-chair': t(
        'elements.pack.names.furniture.officeSwivelChair',
        'Office swivel chair',
    ),
    'pack:furniture/dining-booth': t(
        'elements.pack.names.furniture.diningBooth',
        'Dining booth',
    ),
    'pack:furniture/standing-desk': t(
        'elements.pack.names.furniture.standingDesk',
        'Standing desk',
    ),
    'pack:furniture/nightstand': t(
        'elements.pack.names.furniture.nightstand',
        'Nightstand',
    ),
    'pack:furniture/dresser': t(
        'elements.pack.names.furniture.dresser',
        'Dresser',
    ),
    'pack:furniture/four-poster-bed': t(
        'elements.pack.names.furniture.fourPosterBed',
        'Four poster bed',
    ),
    'pack:furniture/bunk-bed': t(
        'elements.pack.names.furniture.bunkBed',
        'Bunk bed',
    ),
    'pack:furniture/chaise-lounge': t(
        'elements.pack.names.furniture.chaiseLounge',
        'Chaise lounge',
    ),
    'pack:furniture/folding-chair': t(
        'elements.pack.names.furniture.foldingChair',
        'Folding chair',
    ),
    'pack:furniture/picnic-table': t(
        'elements.pack.names.furniture.picnicTable',
        'Picnic table',
    ),
    'pack:furniture/counter-stool': t(
        'elements.pack.names.furniture.counterStool',
        'Counter stool',
    ),
    'pack:furniture/display-cabinet': t(
        'elements.pack.names.furniture.displayCabinet',
        'Display cabinet',
    ),
    'pack:furniture/metal-lockers': t(
        'elements.pack.names.furniture.metalLockers',
        'Metal lockers',
    ),
    'pack:furniture/easel': t('elements.pack.names.furniture.easel', 'Easel'),
    'pack:furniture/wall-mirror': t(
        'elements.pack.names.furniture.wallMirror',
        'Wall mirror',
    ),
    'pack:furniture/sideboard': t(
        'elements.pack.names.furniture.sideboard',
        'Sideboard',
    ),
    'pack:furniture/room-divider': t(
        'elements.pack.names.furniture.roomDivider',
        'Room divider',
    ),
    'pack:furniture/coat-rack': t(
        'elements.pack.names.furniture.coatRack',
        'Coat rack',
    ),
    'pack:furniture/beanbag': t(
        'elements.pack.names.furniture.beanbag',
        'Beanbag',
    ),
    'pack:furniture/ottoman': t(
        'elements.pack.names.furniture.ottoman',
        'Ottoman',
    ),
    'pack:furniture/pedestal-table': t(
        'elements.pack.names.furniture.pedestalTable',
        'Pedestal table',
    ),
    'pack:furniture/tall-drawer-unit': t(
        'elements.pack.names.furniture.tallDrawerUnit',
        'Tall drawer unit',
    ),
    'pack:furniture/rocking-chair': t(
        'elements.pack.names.furniture.rockingChair',
        'Rocking chair',
    ),
    'pack:furniture/chair-one': t(
        'elements.pack.names.furniture.chairOne',
        'Chair one',
    ),
    'pack:furniture/pillow': t(
        'elements.pack.names.furniture.pillow',
        'Pillow',
    ),
    'pack:furniture/bedside-two': t(
        'elements.pack.names.furniture.bedsideTwo',
        'Bedside two',
    ),
    'pack:furniture/bed-flat': t(
        'elements.pack.names.furniture.bedFlat',
        'Bed flat',
    ),
    'pack:furniture/double-bed': t(
        'elements.pack.names.furniture.doubleBed',
        'Double bed',
    ),
    'pack:furniture/chair-director': t(
        'elements.pack.names.furniture.chairDirector',
        'Chair director',
    ),
    'pack:furniture/sofa-two': t(
        'elements.pack.names.furniture.sofaTwo',
        'Sofa two',
    ),
    'pack:furniture/lamp-2': t('elements.pack.names.furniture.lamp2', 'Lamp 2'),
    'pack:furniture/massage-chair-one': t(
        'elements.pack.names.furniture.massageChairOne',
        'Massage chair one',
    ),
    'pack:vehicles/side-view-car': t(
        'elements.pack.names.vehicles.sideViewCar',
        'Side view car',
    ),
    'pack:vehicles/city-bus-side': t(
        'elements.pack.names.vehicles.cityBusSide',
        'City bus side',
    ),
    'pack:vehicles/box-truck-side': t(
        'elements.pack.names.vehicles.boxTruckSide',
        'Box truck side',
    ),
    'pack:vehicles/delivery-van-side': t(
        'elements.pack.names.vehicles.deliveryVanSide',
        'Delivery van side',
    ),
    'pack:vehicles/pickup-truck-side': t(
        'elements.pack.names.vehicles.pickupTruckSide',
        'Pickup truck side',
    ),
    'pack:vehicles/school-bus-side': t(
        'elements.pack.names.vehicles.schoolBusSide',
        'School bus side',
    ),
    'pack:vehicles/boat-with-oars': t(
        'elements.pack.names.vehicles.boatWithOars',
        'Boat with oars',
    ),
    'pack:vehicles/canoe-side': t(
        'elements.pack.names.vehicles.canoeSide',
        'Canoe side',
    ),
    'pack:vehicles/classic-scooter': t(
        'elements.pack.names.vehicles.classicScooter',
        'Classic scooter',
    ),
    'pack:vehicles/mountain-bike-side': t(
        'elements.pack.names.vehicles.mountainBikeSide',
        'Mountain bike side',
    ),
    'pack:vehicles/vehicle-front': t(
        'elements.pack.names.vehicles.vehicleFront',
        'Vehicle front',
    ),
    'pack:vehicles/vehicle-rear': t(
        'elements.pack.names.vehicles.vehicleRear',
        'Vehicle rear',
    ),
    'pack:vehicles/ambulance-side': t(
        'elements.pack.names.vehicles.ambulanceSide',
        'Ambulance side',
    ),
    'pack:vehicles/steering-wheel': t(
        'elements.pack.names.vehicles.steeringWheel',
        'Steering wheel',
    ),
    'pack:vehicles/helicopter': t(
        'elements.pack.names.vehicles.helicopter',
        'Helicopter',
    ),
    'pack:vehicles/motorbike': t(
        'elements.pack.names.vehicles.motorbike',
        'Motorbike',
    ),
    'pack:vehicles/plane': t('elements.pack.names.vehicles.plane', 'Plane'),
    'pack:vehicles/ship': t('elements.pack.names.vehicles.ship', 'Ship'),
    'pack:vehicles/train': t('elements.pack.names.vehicles.train', 'Train'),
    'pack:vehicles/tractor': t(
        'elements.pack.names.vehicles.tractor',
        'Tractor',
    ),
    'pack:vehicles/ambulance': t(
        'elements.pack.names.vehicles.ambulance',
        'Ambulance',
    ),
    'pack:vehicles/firetruck': t(
        'elements.pack.names.vehicles.firetruck',
        'Firetruck',
    ),
    'pack:vehicles/forklift': t(
        'elements.pack.names.vehicles.forklift',
        'Forklift',
    ),
    'pack:vehicles/ferry': t('elements.pack.names.vehicles.ferry', 'Ferry'),
    'pack:vehicles/submarine': t(
        'elements.pack.names.vehicles.submarine',
        'Submarine',
    ),
    'pack:vehicles/camper': t('elements.pack.names.vehicles.camper', 'Camper'),
    'pack:vehicles/skateboard': t(
        'elements.pack.names.vehicles.skateboard',
        'Skateboard',
    ),
    'pack:vehicles/car-suv': t(
        'elements.pack.names.vehicles.carSuv',
        'Car SUV',
    ),
    'pack:vehicles/aerial-lift': t(
        'elements.pack.names.vehicles.aerialLift',
        'Aerial lift',
    ),
    'pack:vehicles/cable-car': t(
        'elements.pack.names.vehicles.cableCar',
        'Cable car',
    ),
    'pack:vehicles/air-balloon': t(
        'elements.pack.names.vehicles.airBalloon',
        'Air balloon',
    ),
    'pack:vehicles/car-battery': t(
        'elements.pack.names.vehicles.carBattery',
        'Car battery',
    ),
    'pack:vehicles/cruise': t('elements.pack.names.vehicles.cruise', 'Cruise'),
    'pack:vehicles/backhoe': t(
        'elements.pack.names.vehicles.backhoe',
        'Backhoe',
    ),
    'pack:vehicles/frigate': t(
        'elements.pack.names.vehicles.frigate',
        'Frigate',
    ),
    'pack:vehicles/bulldozer': t(
        'elements.pack.names.vehicles.bulldozer',
        'Bulldozer',
    ),
    'pack:vehicles/high-speed-rail': t(
        'elements.pack.names.vehicles.highSpeedRail',
        'High speed rail',
    ),
    'pack:vehicles/bus-stop': t(
        'elements.pack.names.vehicles.busStop',
        'Bus stop',
    ),
    'pack:vehicles/hot-air-balloon': t(
        'elements.pack.names.vehicles.hotAirBalloon',
        'Hot air balloon',
    ),
    'pack:vehicles/manual-gear': t(
        'elements.pack.names.vehicles.manualGear',
        'Manual gear',
    ),
    'pack:vehicles/four-wheel-drive': t(
        'elements.pack.names.vehicles.fourWheelDrive',
        'Four wheel drive',
    ),
    'pack:vehicles/railway': t(
        'elements.pack.names.vehicles.railway',
        'Railway',
    ),
    'pack:vehicles/car-crane': t(
        'elements.pack.names.vehicles.carCrane',
        'Car crane',
    ),
    'pack:vehicles/rocket': t('elements.pack.names.vehicles.rocket', 'Rocket'),
    'pack:vehicles/colliding-cars': t(
        'elements.pack.names.vehicles.collidingCars',
        'Colliding cars',
    ),
    'pack:vehicles/sailing': t(
        'elements.pack.names.vehicles.sailing',
        'Sailing',
    ),
    'pack:vehicles/car-door': t(
        'elements.pack.names.vehicles.carDoor',
        'Car door',
    ),
    'pack:vehicles/car-lifter': t(
        'elements.pack.names.vehicles.carLifter',
        'Car lifter',
    ),
    'pack:vehicles/subway': t('elements.pack.names.vehicles.subway', 'Subway'),
    'pack:vehicles/taxi': t('elements.pack.names.vehicles.taxi', 'Taxi'),
    'pack:vehicles/caravan': t(
        'elements.pack.names.vehicles.caravan',
        'Caravan',
    ),
    'pack:vehicles/tour-bus': t(
        'elements.pack.names.vehicles.tourBus',
        'Tour bus',
    ),
    'pack:vehicles/drawbar-trailer': t(
        'elements.pack.names.vehicles.drawbarTrailer',
        'Drawbar trailer',
    ),
    'pack:vehicles/transporter': t(
        'elements.pack.names.vehicles.transporter',
        'Transporter',
    ),
    'pack:vehicles/drone': t('elements.pack.names.vehicles.drone', 'Drone'),
    'pack:vehicles/truck': t('elements.pack.names.vehicles.truck', 'Truck'),
    'pack:vehicles/engine': t('elements.pack.names.vehicles.engine', 'Engine'),
    'pack:vehicles/bus-two': t(
        'elements.pack.names.vehicles.busTwo',
        'Bus two',
    ),
    'pack:vehicles/airplane-window': t(
        'elements.pack.names.vehicles.airplaneWindow',
        'Airplane window',
    ),
    'pack:vehicles/jetpack': t(
        'elements.pack.names.vehicles.jetpack',
        'Jetpack',
    ),
    'pack:vehicles/jetski': t('elements.pack.names.vehicles.jetski', 'Jetski'),
    'pack:vehicles/moped': t('elements.pack.names.vehicles.moped', 'Moped'),
    'pack:vehicles/parachute': t(
        'elements.pack.names.vehicles.parachute',
        'Parachute',
    ),
    'pack:vehicles/propeller': t(
        'elements.pack.names.vehicles.propeller',
        'Propeller',
    ),
    'pack:vehicles/rollercoaster': t(
        'elements.pack.names.vehicles.rollercoaster',
        'Rollercoaster',
    ),
    'pack:vehicles/rv-truck': t(
        'elements.pack.names.vehicles.rvTruck',
        'RV truck',
    ),
    'pack:vehicles/sailboat-2': t(
        'elements.pack.names.vehicles.sailboat2',
        'Sailboat 2',
    ),
    'pack:vehicles/scooter-electric': t(
        'elements.pack.names.vehicles.scooterElectric',
        'Scooter electric',
    ),
    'pack:vehicles/segway': t('elements.pack.names.vehicles.segway', 'Segway'),
    'pack:vehicles/semi-trailer': t(
        'elements.pack.names.vehicles.semiTrailer',
        'Semi trailer',
    ),
    'pack:vehicles/sleigh': t('elements.pack.names.vehicles.sleigh', 'Sleigh'),
    'pack:vehicles/speedboat': t(
        'elements.pack.names.vehicles.speedboat',
        'Speedboat',
    ),
    'pack:buildings/gable-house': t(
        'elements.pack.names.buildings.gableHouse',
        'Gable house',
    ),
    'pack:buildings/row-house': t(
        'elements.pack.names.buildings.rowHouse',
        'Row house',
    ),
    'pack:buildings/modern-villa': t(
        'elements.pack.names.buildings.modernVilla',
        'Modern villa',
    ),
    'pack:buildings/detached-garage': t(
        'elements.pack.names.buildings.detachedGarage',
        'Detached garage',
    ),
    'pack:buildings/barn': t('elements.pack.names.buildings.barn', 'Barn'),
    'pack:buildings/greenhouse': t(
        'elements.pack.names.buildings.greenhouse',
        'Greenhouse',
    ),
    'pack:buildings/garden-shed': t(
        'elements.pack.names.buildings.gardenShed',
        'Garden shed',
    ),
    'pack:buildings/log-cabin': t(
        'elements.pack.names.buildings.logCabin',
        'Log cabin',
    ),
    'pack:buildings/street-corner-shop': t(
        'elements.pack.names.buildings.streetCornerShop',
        'Street corner shop',
    ),
    'pack:buildings/apartment-block': t(
        'elements.pack.names.buildings.apartmentBlock',
        'Apartment block',
    ),
    'pack:buildings/low-rise-office': t(
        'elements.pack.names.buildings.lowRiseOffice',
        'Low rise office',
    ),
    'pack:buildings/water-tower': t(
        'elements.pack.names.buildings.waterTower',
        'Water tower',
    ),
    'pack:buildings/train-platform': t(
        'elements.pack.names.buildings.trainPlatform',
        'Train platform',
    ),
    'pack:buildings/subway-entrance': t(
        'elements.pack.names.buildings.subwayEntrance',
        'Subway entrance',
    ),
    'pack:buildings/watchtower': t(
        'elements.pack.names.buildings.watchtower',
        'Watchtower',
    ),
    'pack:buildings/town-hall': t(
        'elements.pack.names.buildings.townHall',
        'Town hall',
    ),
    'pack:buildings/boathouse': t(
        'elements.pack.names.buildings.boathouse',
        'Boathouse',
    ),
    'pack:buildings/corner-cafe': t(
        'elements.pack.names.buildings.cornerCafe',
        'Corner cafe',
    ),
    'pack:buildings/mountain-chalet': t(
        'elements.pack.names.buildings.mountainChalet',
        'Mountain chalet',
    ),
    'pack:buildings/townhouse-front': t(
        'elements.pack.names.buildings.townhouseFront',
        'Townhouse front',
    ),
    'pack:buildings/street-market-stall': t(
        'elements.pack.names.buildings.streetMarketStall',
        'Street market stall',
    ),
    'pack:buildings/theater-marquee': t(
        'elements.pack.names.buildings.theaterMarquee',
        'Theater marquee',
    ),
    'pack:buildings/building-warehouse': t(
        'elements.pack.names.buildings.buildingWarehouse',
        'Building warehouse',
    ),
    'pack:buildings/building-lighthouse': t(
        'elements.pack.names.buildings.buildingLighthouse',
        'Building lighthouse',
    ),
    'pack:buildings/building-hospital': t(
        'elements.pack.names.buildings.buildingHospital',
        'Building hospital',
    ),
    'pack:buildings/shop': t('elements.pack.names.buildings.shop', 'Shop'),
    'pack:buildings/school': t(
        'elements.pack.names.buildings.school',
        'School',
    ),
    'pack:buildings/garage': t(
        'elements.pack.names.buildings.garage',
        'Garage',
    ),
    'pack:buildings/prison': t(
        'elements.pack.names.buildings.prison',
        'Prison',
    ),
    'pack:buildings/museum-one': t(
        'elements.pack.names.buildings.museumOne',
        'Museum one',
    ),
    'pack:buildings/signal-tower-one': t(
        'elements.pack.names.buildings.signalTowerOne',
        'Signal tower one',
    ),
    'pack:buildings/mosque': t(
        'elements.pack.names.buildings.mosque',
        'Mosque',
    ),
    'pack:buildings/building-airport': t(
        'elements.pack.names.buildings.buildingAirport',
        'Building airport',
    ),
    'pack:buildings/arc-de-triomphe': t(
        'elements.pack.names.buildings.arcDeTriomphe',
        'Arc de triomphe',
    ),
    'pack:buildings/building-arch': t(
        'elements.pack.names.buildings.buildingArch',
        'Building arch',
    ),
    'pack:buildings/booth': t('elements.pack.names.buildings.booth', 'Booth'),
    'pack:buildings/building-bank': t(
        'elements.pack.names.buildings.buildingBank',
        'Building bank',
    ),
    'pack:buildings/chinese-pavilion': t(
        'elements.pack.names.buildings.chinesePavilion',
        'Chinese pavilion',
    ),
    'pack:buildings/building-bridge-2': t(
        'elements.pack.names.buildings.buildingBridge2',
        'Building bridge 2',
    ),
    'pack:buildings/chimney': t(
        'elements.pack.names.buildings.chimney',
        'Chimney',
    ),
    'pack:buildings/building-bridge': t(
        'elements.pack.names.buildings.buildingBridge',
        'Building bridge',
    ),
    'pack:buildings/circle-house': t(
        'elements.pack.names.buildings.circleHouse',
        'Circle house',
    ),
    'pack:buildings/building-broadcast-tower': t(
        'elements.pack.names.buildings.buildingBroadcastTower',
        'Building broadcast tower',
    ),
    'pack:buildings/city-gate': t(
        'elements.pack.names.buildings.cityGate',
        'City gate',
    ),
    'pack:buildings/building-castle': t(
        'elements.pack.names.buildings.buildingCastle',
        'Building castle',
    ),
    'pack:buildings/clock-tower': t(
        'elements.pack.names.buildings.clockTower',
        'Clock tower',
    ),
    'pack:buildings/building-church': t(
        'elements.pack.names.buildings.buildingChurch',
        'Building church',
    ),
    'pack:buildings/dome': t('elements.pack.names.buildings.dome', 'Dome'),
    'pack:buildings/building-circus': t(
        'elements.pack.names.buildings.buildingCircus',
        'Building circus',
    ),
    'pack:buildings/factory-building': t(
        'elements.pack.names.buildings.factoryBuilding',
        'Factory building',
    ),
    'pack:buildings/building-community': t(
        'elements.pack.names.buildings.buildingCommunity',
        'Building community',
    ),
    'pack:buildings/ferris-wheel': t(
        'elements.pack.names.buildings.ferrisWheel',
        'Ferris wheel',
    ),
    'pack:buildings/building-cottage': t(
        'elements.pack.names.buildings.buildingCottage',
        'Building cottage',
    ),
    'pack:buildings/future-build-one': t(
        'elements.pack.names.buildings.futureBuildOne',
        'Future build one',
    ),
    'pack:buildings/building-eiffel-tower': t(
        'elements.pack.names.buildings.buildingEiffelTower',
        'Building eiffel tower',
    ),
    'pack:buildings/future-build-three': t(
        'elements.pack.names.buildings.futureBuildThree',
        'Future build three',
    ),
    'pack:buildings/building-estate': t(
        'elements.pack.names.buildings.buildingEstate',
        'Building estate',
    ),
    'pack:buildings/future-build-two': t(
        'elements.pack.names.buildings.futureBuildTwo',
        'Future build two',
    ),
    'pack:buildings/building-factory-2': t(
        'elements.pack.names.buildings.buildingFactory2',
        'Building factory 2',
    ),
    'pack:buildings/great-wall': t(
        'elements.pack.names.buildings.greatWall',
        'Great wall',
    ),
    'pack:buildings/building-factory': t(
        'elements.pack.names.buildings.buildingFactory',
        'Building factory',
    ),
    'pack:buildings/hotel': t('elements.pack.names.buildings.hotel', 'Hotel'),
    'pack:buildings/building-fortress': t(
        'elements.pack.names.buildings.buildingFortress',
        'Building fortress',
    ),
    'pack:buildings/maya': t('elements.pack.names.buildings.maya', 'Maya'),
    'pack:buildings/monument-one': t(
        'elements.pack.names.buildings.monumentOne',
        'Monument one',
    ),
    'pack:buildings/monument-two': t(
        'elements.pack.names.buildings.monumentTwo',
        'Monument two',
    ),
    'pack:buildings/building-monument': t(
        'elements.pack.names.buildings.buildingMonument',
        'Building monument',
    ),
    'pack:buildings/building-mosque': t(
        'elements.pack.names.buildings.buildingMosque',
        'Building mosque',
    ),
    'pack:buildings/museum-two': t(
        'elements.pack.names.buildings.museumTwo',
        'Museum two',
    ),
    'pack:buildings/building-pavilion': t(
        'elements.pack.names.buildings.buildingPavilion',
        'Building pavilion',
    ),
    'pack:plants-and-trees/round-canopy-tree': t(
        'elements.pack.names.plantsAndTrees.roundCanopyTree',
        'Round canopy tree',
    ),
    'pack:plants-and-trees/pine-tree': t(
        'elements.pack.names.plantsAndTrees.pineTree',
        'Pine tree',
    ),
    'pack:plants-and-trees/birch-tree': t(
        'elements.pack.names.plantsAndTrees.birchTree',
        'Birch tree',
    ),
    'pack:plants-and-trees/palm-tree': t(
        'elements.pack.names.plantsAndTrees.palmTree',
        'Palm tree',
    ),
    'pack:plants-and-trees/willow-tree': t(
        'elements.pack.names.plantsAndTrees.willowTree',
        'Willow tree',
    ),
    'pack:plants-and-trees/bare-tree': t(
        'elements.pack.names.plantsAndTrees.bareTree',
        'Bare tree',
    ),
    'pack:plants-and-trees/tree-stump': t(
        'elements.pack.names.plantsAndTrees.treeStump',
        'Tree stump',
    ),
    'pack:plants-and-trees/low-hedge': t(
        'elements.pack.names.plantsAndTrees.lowHedge',
        'Low hedge',
    ),
    'pack:plants-and-trees/potted-palm': t(
        'elements.pack.names.plantsAndTrees.pottedPalm',
        'Potted palm',
    ),
    'pack:plants-and-trees/cactus-in-pot': t(
        'elements.pack.names.plantsAndTrees.cactusInPot',
        'Cactus in pot',
    ),
    'pack:plants-and-trees/climbing-vine': t(
        'elements.pack.names.plantsAndTrees.climbingVine',
        'Climbing vine',
    ),
    'pack:plants-and-trees/reeds': t(
        'elements.pack.names.plantsAndTrees.reeds',
        'Reeds',
    ),
    'pack:plants-and-trees/lily-pad': t(
        'elements.pack.names.plantsAndTrees.lilyPad',
        'Lily pad',
    ),
    'pack:plants-and-trees/wheat-stalk': t(
        'elements.pack.names.plantsAndTrees.wheatStalk',
        'Wheat stalk',
    ),
    'pack:plants-and-trees/bamboo': t(
        'elements.pack.names.plantsAndTrees.bamboo',
        'Bamboo',
    ),
    'pack:plants-and-trees/cypress-tree': t(
        'elements.pack.names.plantsAndTrees.cypressTree',
        'Cypress tree',
    ),
    'pack:plants-and-trees/orchard-tree': t(
        'elements.pack.names.plantsAndTrees.orchardTree',
        'Orchard tree',
    ),
    'pack:plants-and-trees/spruce-tree': t(
        'elements.pack.names.plantsAndTrees.spruceTree',
        'Spruce tree',
    ),
    'pack:plants-and-trees/oak-tree': t(
        'elements.pack.names.plantsAndTrees.oakTree',
        'Oak tree',
    ),
    'pack:plants-and-trees/forest-line': t(
        'elements.pack.names.plantsAndTrees.forestLine',
        'Forest line',
    ),
    'pack:plants-and-trees/fern': t(
        'elements.pack.names.plantsAndTrees.fern',
        'Fern',
    ),
    'pack:plants-and-trees/tuft-of-grass': t(
        'elements.pack.names.plantsAndTrees.tuftOfGrass',
        'Tuft of grass',
    ),
    'pack:plants-and-trees/pampas-grass': t(
        'elements.pack.names.plantsAndTrees.pampasGrass',
        'Pampas grass',
    ),
    'pack:plants-and-trees/hanging-plant': t(
        'elements.pack.names.plantsAndTrees.hangingPlant',
        'Hanging plant',
    ),
    'pack:plants-and-trees/flower-planter': t(
        'elements.pack.names.plantsAndTrees.flowerPlanter',
        'Flower planter',
    ),
    'pack:plants-and-trees/plant': t(
        'elements.pack.names.plantsAndTrees.plant',
        'Plant',
    ),
    'pack:plants-and-trees/plant-2': t(
        'elements.pack.names.plantsAndTrees.plant2',
        'Plant 2',
    ),
    'pack:plants-and-trees/sapling': t(
        'elements.pack.names.plantsAndTrees.sapling',
        'Sapling',
    ),
    'pack:plants-and-trees/seedling': t(
        'elements.pack.names.plantsAndTrees.seedling',
        'Seedling',
    ),
    'pack:plants-and-trees/twig': t(
        'elements.pack.names.plantsAndTrees.twig',
        'Twig',
    ),
    'pack:plants-and-trees/tree-one': t(
        'elements.pack.names.plantsAndTrees.treeOne',
        'Tree one',
    ),
    'pack:plants-and-trees/tree-two': t(
        'elements.pack.names.plantsAndTrees.treeTwo',
        'Tree two',
    ),
    'pack:plants-and-trees/coconut-tree': t(
        'elements.pack.names.plantsAndTrees.coconutTree',
        'Coconut tree',
    ),
    'pack:plants-and-trees/cactus': t(
        'elements.pack.names.plantsAndTrees.cactus',
        'Cactus',
    ),
    'pack:plants-and-trees/flower': t(
        'elements.pack.names.plantsAndTrees.flower',
        'Flower',
    ),
    'pack:plants-and-trees/wood': t(
        'elements.pack.names.plantsAndTrees.wood',
        'Wood',
    ),
    'pack:plants-and-trees/acorn': t(
        'elements.pack.names.plantsAndTrees.acorn',
        'Acorn',
    ),
    'pack:plants-and-trees/bloom': t(
        'elements.pack.names.plantsAndTrees.bloom',
        'Bloom',
    ),
    'pack:plants-and-trees/blossom': t(
        'elements.pack.names.plantsAndTrees.blossom',
        'Blossom',
    ),
    'pack:plants-and-trees/christmas-tree': t(
        'elements.pack.names.plantsAndTrees.christmasTree',
        'Christmas tree',
    ),
    'pack:outdoors/river-boulders': t(
        'elements.pack.names.outdoors.riverBoulders',
        'River boulders',
    ),
    'pack:outdoors/rock-outcrop': t(
        'elements.pack.names.outdoors.rockOutcrop',
        'Rock outcrop',
    ),
    'pack:outdoors/mountain-range': t(
        'elements.pack.names.outdoors.mountainRange',
        'Mountain range',
    ),
    'pack:outdoors/canyon': t('elements.pack.names.outdoors.canyon', 'Canyon'),
    'pack:outdoors/rolling-hills': t(
        'elements.pack.names.outdoors.rollingHills',
        'Rolling hills',
    ),
    'pack:outdoors/waterfall': t(
        'elements.pack.names.outdoors.waterfall',
        'Waterfall',
    ),
    'pack:outdoors/winding-river': t(
        'elements.pack.names.outdoors.windingRiver',
        'Winding river',
    ),
    'pack:outdoors/path-perspective': t(
        'elements.pack.names.outdoors.pathPerspective',
        'Path perspective',
    ),
    'pack:outdoors/road-sidewalk': t(
        'elements.pack.names.outdoors.roadSidewalk',
        'Road sidewalk',
    ),
    'pack:outdoors/road-hairpin': t(
        'elements.pack.names.outdoors.roadHairpin',
        'Road hairpin',
    ),
    'pack:outdoors/t-junction': t(
        'elements.pack.names.outdoors.tJunction',
        'T junction',
    ),
    'pack:outdoors/crossroads': t(
        'elements.pack.names.outdoors.crossroads',
        'Crossroads',
    ),
    'pack:outdoors/picket-fence': t(
        'elements.pack.names.outdoors.picketFence',
        'Picket fence',
    ),
    'pack:outdoors/chain-link-fence': t(
        'elements.pack.names.outdoors.chainLinkFence',
        'Chain link fence',
    ),
    'pack:outdoors/road-guardrail': t(
        'elements.pack.names.outdoors.roadGuardrail',
        'Road guardrail',
    ),
    'pack:outdoors/campfire-ring': t(
        'elements.pack.names.outdoors.campfireRing',
        'Campfire ring',
    ),
    'pack:outdoors/camping-tent': t(
        'elements.pack.names.outdoors.campingTent',
        'Camping tent',
    ),
    'pack:outdoors/trail-signpost': t(
        'elements.pack.names.outdoors.trailSignpost',
        'Trail signpost',
    ),
    'pack:outdoors/wooden-dock': t(
        'elements.pack.names.outdoors.woodenDock',
        'Wooden dock',
    ),
    'pack:outdoors/footbridge': t(
        'elements.pack.names.outdoors.footbridge',
        'Footbridge',
    ),
    'pack:outdoors/playground-slide': t(
        'elements.pack.names.outdoors.playgroundSlide',
        'Playground slide',
    ),
    'pack:outdoors/swingset': t(
        'elements.pack.names.outdoors.swingset',
        'Swingset',
    ),
    'pack:outdoors/street-lamppost': t(
        'elements.pack.names.outdoors.streetLamppost',
        'Street lamppost',
    ),
    'pack:outdoors/fire-hydrant': t(
        'elements.pack.names.outdoors.fireHydrant',
        'Fire hydrant',
    ),
    'pack:outdoors/bus-shelter': t(
        'elements.pack.names.outdoors.busShelter',
        'Bus shelter',
    ),
    'pack:outdoors/mailbox-on-post': t(
        'elements.pack.names.outdoors.mailboxOnPost',
        'Mailbox on post',
    ),
    'pack:outdoors/rocky-shoreline': t(
        'elements.pack.names.outdoors.rockyShoreline',
        'Rocky shoreline',
    ),
    'pack:outdoors/beach-dunes': t(
        'elements.pack.names.outdoors.beachDunes',
        'Beach dunes',
    ),
    'pack:outdoors/cliff-edge': t(
        'elements.pack.names.outdoors.cliffEdge',
        'Cliff edge',
    ),
    'pack:outdoors/gravel-path': t(
        'elements.pack.names.outdoors.gravelPath',
        'Gravel path',
    ),
    'pack:outdoors/wooden-pier-side': t(
        'elements.pack.names.outdoors.woodenPierSide',
        'Wooden pier side',
    ),
    'pack:outdoors/beach-lifeguard-tower': t(
        'elements.pack.names.outdoors.beachLifeguardTower',
        'Beach lifeguard tower',
    ),
    'pack:outdoors/garden-arch': t(
        'elements.pack.names.outdoors.gardenArch',
        'Garden arch',
    ),
    'pack:outdoors/sidewalk-cafe-set': t(
        'elements.pack.names.outdoors.sidewalkCafeSet',
        'Sidewalk cafe set',
    ),
    'pack:outdoors/street-newsstand': t(
        'elements.pack.names.outdoors.streetNewsstand',
        'Street newsstand',
    ),
    'pack:outdoors/walking-trail-marker': t(
        'elements.pack.names.outdoors.walkingTrailMarker',
        'Walking trail marker',
    ),
    'pack:outdoors/bus-stop-bench': t(
        'elements.pack.names.outdoors.busStopBench',
        'Bus stop bench',
    ),
    'pack:outdoors/traffic-lights': t(
        'elements.pack.names.outdoors.trafficLights',
        'Traffic lights',
    ),
    'pack:outdoors/parking-meter': t(
        'elements.pack.names.outdoors.parkingMeter',
        'Parking meter',
    ),
    'pack:outdoors/fountain': t(
        'elements.pack.names.outdoors.fountain',
        'Fountain',
    ),
    'pack:outdoors/windsock': t(
        'elements.pack.names.outdoors.windsock',
        'Windsock',
    ),
    'pack:outdoors/tent': t('elements.pack.names.outdoors.tent', 'Tent'),
    'pack:outdoors/volcano': t(
        'elements.pack.names.outdoors.volcano',
        'Volcano',
    ),
    'pack:outdoors/ladder': t('elements.pack.names.outdoors.ladder', 'Ladder'),
    'pack:outdoors/road-cone': t(
        'elements.pack.names.outdoors.roadCone',
        'Road cone',
    ),
    'pack:outdoors/road-sign': t(
        'elements.pack.names.outdoors.roadSign',
        'Road sign',
    ),
    'pack:outdoors/beach': t('elements.pack.names.outdoors.beach', 'Beach'),
    'pack:outdoors/road': t('elements.pack.names.outdoors.road', 'Road'),
    'pack:outdoors/anchor': t('elements.pack.names.outdoors.anchor', 'Anchor'),
    'pack:outdoors/beach-umbrella': t(
        'elements.pack.names.outdoors.beachUmbrella',
        'Beach umbrella',
    ),
    'pack:outdoors/binoculars': t(
        'elements.pack.names.outdoors.binoculars',
        'Binoculars',
    ),
    'pack:outdoors/camp': t('elements.pack.names.outdoors.camp', 'Camp'),
    'pack:outdoors/campfire': t(
        'elements.pack.names.outdoors.campfire',
        'Campfire',
    ),
    'pack:outdoors/fishing': t(
        'elements.pack.names.outdoors.fishing',
        'Fishing',
    ),
    'pack:outdoors/fence': t('elements.pack.names.outdoors.fence', 'Fence'),
    'pack:outdoors/float': t('elements.pack.names.outdoors.float', 'Float'),
    'pack:outdoors/flag-2': t('elements.pack.names.outdoors.flag2', 'Flag 2'),
    'pack:outdoors/guide-board': t(
        'elements.pack.names.outdoors.guideBoard',
        'Guide board',
    ),
    'pack:outdoors/flag-3': t('elements.pack.names.outdoors.flag3', 'Flag 3'),
    'pack:outdoors/landscape': t(
        'elements.pack.names.outdoors.landscape',
        'Landscape',
    ),
    'pack:outdoors/map-road': t(
        'elements.pack.names.outdoors.mapRoad',
        'Map road',
    ),
    'pack:outdoors/grave-2': t(
        'elements.pack.names.outdoors.grave2',
        'Grave 2',
    ),
    'pack:outdoors/map-road-two': t(
        'elements.pack.names.outdoors.mapRoadTwo',
        'Map road two',
    ),
    'pack:outdoors/grave': t('elements.pack.names.outdoors.grave', 'Grave'),
    'pack:outdoors/mountain': t(
        'elements.pack.names.outdoors.mountain',
        'Mountain',
    ),
    'pack:office-and-school/desktop-monitor-on-stand': t(
        'elements.pack.names.officeAndSchool.desktopMonitorOnStand',
        'Desktop monitor on stand',
    ),
    'pack:office-and-school/open-laptop-front': t(
        'elements.pack.names.officeAndSchool.openLaptopFront',
        'Open laptop front',
    ),
    'pack:office-and-school/laptop-side-view': t(
        'elements.pack.names.officeAndSchool.laptopSideView',
        'Laptop side view',
    ),
    'pack:office-and-school/office-cubicle': t(
        'elements.pack.names.officeAndSchool.officeCubicle',
        'Office cubicle',
    ),
    'pack:office-and-school/office-whiteboard': t(
        'elements.pack.names.officeAndSchool.officeWhiteboard',
        'Office whiteboard',
    ),
    'pack:office-and-school/pinboard': t(
        'elements.pack.names.officeAndSchool.pinboard',
        'Pinboard',
    ),
    'pack:office-and-school/paper-stack': t(
        'elements.pack.names.officeAndSchool.paperStack',
        'Paper stack',
    ),
    'pack:office-and-school/file-cabinet': t(
        'elements.pack.names.officeAndSchool.fileCabinet',
        'File cabinet',
    ),
    'pack:office-and-school/rolling-document-cart': t(
        'elements.pack.names.officeAndSchool.rollingDocumentCart',
        'Rolling document cart',
    ),
    'pack:office-and-school/desk-organizer': t(
        'elements.pack.names.officeAndSchool.deskOrganizer',
        'Desk organizer',
    ),
    'pack:office-and-school/classroom-desk': t(
        'elements.pack.names.officeAndSchool.classroomDesk',
        'Classroom desk',
    ),
    'pack:office-and-school/lecture-podium': t(
        'elements.pack.names.officeAndSchool.lecturePodium',
        'Lecture podium',
    ),
    'pack:office-and-school/desk-nameplate': t(
        'elements.pack.names.officeAndSchool.deskNameplate',
        'Desk nameplate',
    ),
    'pack:office-and-school/stapler': t(
        'elements.pack.names.officeAndSchool.stapler',
        'Stapler',
    ),
    'pack:office-and-school/tape-dispenser': t(
        'elements.pack.names.officeAndSchool.tapeDispenser',
        'Tape dispenser',
    ),
    'pack:office-and-school/desk-telephone': t(
        'elements.pack.names.officeAndSchool.deskTelephone',
        'Desk telephone',
    ),
    'pack:office-and-school/visitor-badge': t(
        'elements.pack.names.officeAndSchool.visitorBadge',
        'Visitor badge',
    ),
    'pack:office-and-school/binder-shelf': t(
        'elements.pack.names.officeAndSchool.binderShelf',
        'Binder shelf',
    ),
    'pack:office-and-school/printer': t(
        'elements.pack.names.officeAndSchool.printer',
        'Printer',
    ),
    'pack:office-and-school/paperclip': t(
        'elements.pack.names.officeAndSchool.paperclip',
        'Paperclip',
    ),
    'pack:office-and-school/pencil': t(
        'elements.pack.names.officeAndSchool.pencil',
        'Pencil',
    ),
    'pack:office-and-school/book': t(
        'elements.pack.names.officeAndSchool.book',
        'Book',
    ),
    'pack:office-and-school/clipboard': t(
        'elements.pack.names.officeAndSchool.clipboard',
        'Clipboard',
    ),
    'pack:office-and-school/notes': t(
        'elements.pack.names.officeAndSchool.notes',
        'Notes',
    ),
    'pack:office-and-school/calculator': t(
        'elements.pack.names.officeAndSchool.calculator',
        'Calculator',
    ),
    'pack:office-and-school/blackboard': t(
        'elements.pack.names.officeAndSchool.blackboard',
        'Blackboard',
    ),
    'pack:office-and-school/ruler-measure': t(
        'elements.pack.names.officeAndSchool.rulerMeasure',
        'Ruler measure',
    ),
    'pack:office-and-school/calendar': t(
        'elements.pack.names.officeAndSchool.calendar',
        'Calendar',
    ),
    'pack:office-and-school/folder-open': t(
        'elements.pack.names.officeAndSchool.folderOpen',
        'Folder open',
    ),
    'pack:office-and-school/desk': t(
        'elements.pack.names.officeAndSchool.desk',
        'Desk',
    ),
    'pack:office-and-school/shredder': t(
        'elements.pack.names.officeAndSchool.shredder',
        'Shredder',
    ),
    'pack:office-and-school/abacus': t(
        'elements.pack.names.officeAndSchool.abacus',
        'Abacus',
    ),
    'pack:office-and-school/agreement': t(
        'elements.pack.names.officeAndSchool.agreement',
        'Agreement',
    ),
    'pack:office-and-school/address-book': t(
        'elements.pack.names.officeAndSchool.addressBook',
        'Address book',
    ),
    'pack:office-and-school/briefcase': t(
        'elements.pack.names.officeAndSchool.briefcase',
        'Briefcase',
    ),
    'pack:office-and-school/book-open': t(
        'elements.pack.names.officeAndSchool.bookOpen',
        'Book open',
    ),
    'pack:office-and-school/briefcase-2': t(
        'elements.pack.names.officeAndSchool.briefcase2',
        'Briefcase 2',
    ),
    'pack:office-and-school/certificate': t(
        'elements.pack.names.officeAndSchool.certificate',
        'Certificate',
    ),
    'pack:office-and-school/classroom': t(
        'elements.pack.names.officeAndSchool.classroom',
        'Classroom',
    ),
    'pack:office-and-school/chalkboard-teacher': t(
        'elements.pack.names.officeAndSchool.chalkboardTeacher',
        'Chalkboard teacher',
    ),
    'pack:office-and-school/collect-picture': t(
        'elements.pack.names.officeAndSchool.collectPicture',
        'Collect picture',
    ),
    'pack:office-and-school/clipboard-list': t(
        'elements.pack.names.officeAndSchool.clipboardList',
        'Clipboard list',
    ),
    'pack:office-and-school/envelope': t(
        'elements.pack.names.officeAndSchool.envelope',
        'Envelope',
    ),
    'pack:office-and-school/books': t(
        'elements.pack.names.officeAndSchool.books',
        'Books',
    ),
    'pack:office-and-school/folder-close': t(
        'elements.pack.names.officeAndSchool.folderClose',
        'Folder close',
    ),
    'pack:office-and-school/book-2': t(
        'elements.pack.names.officeAndSchool.book2',
        'Book 2',
    ),
    'pack:office-and-school/form-one': t(
        'elements.pack.names.officeAndSchool.formOne',
        'Form one',
    ),
    'pack:office-and-school/book-upload': t(
        'elements.pack.names.officeAndSchool.bookUpload',
        'Book upload',
    ),
    'pack:office-and-school/gavel': t(
        'elements.pack.names.officeAndSchool.gavel',
        'Gavel',
    ),
    'pack:office-and-school/bookmarks': t(
        'elements.pack.names.officeAndSchool.bookmarks',
        'Bookmarks',
    ),
    'pack:office-and-school/hourglass': t(
        'elements.pack.names.officeAndSchool.hourglass',
        'Hourglass',
    ),
    'pack:office-and-school/label': t(
        'elements.pack.names.officeAndSchool.label',
        'Label',
    ),
    'pack:office-and-school/calendar-event': t(
        'elements.pack.names.officeAndSchool.calendarEvent',
        'Calendar event',
    ),
    'pack:office-and-school/level': t(
        'elements.pack.names.officeAndSchool.level',
        'Level',
    ),
    'pack:office-and-school/calendar-month': t(
        'elements.pack.names.officeAndSchool.calendarMonth',
        'Calendar month',
    ),
    'pack:office-and-school/newspaper-folding': t(
        'elements.pack.names.officeAndSchool.newspaperFolding',
        'Newspaper folding',
    ),
    'pack:office-and-school/calendar-week': t(
        'elements.pack.names.officeAndSchool.calendarWeek',
        'Calendar week',
    ),
    'pack:home-and-interiors/panel-door': t(
        'elements.pack.names.homeAndInteriors.panelDoor',
        'Panel door',
    ),
    'pack:home-and-interiors/window-with-curtains': t(
        'elements.pack.names.homeAndInteriors.windowWithCurtains',
        'Window with curtains',
    ),
    'pack:home-and-interiors/fireplace-mantel': t(
        'elements.pack.names.homeAndInteriors.fireplaceMantel',
        'Fireplace mantel',
    ),
    'pack:home-and-interiors/radiator': t(
        'elements.pack.names.homeAndInteriors.radiator',
        'Radiator',
    ),
    'pack:home-and-interiors/ceiling-pendant': t(
        'elements.pack.names.homeAndInteriors.ceilingPendant',
        'Ceiling pendant',
    ),
    'pack:home-and-interiors/wall-sconce': t(
        'elements.pack.names.homeAndInteriors.wallSconce',
        'Wall sconce',
    ),
    'pack:home-and-interiors/rug-with-fringe': t(
        'elements.pack.names.homeAndInteriors.rugWithFringe',
        'Rug with fringe',
    ),
    'pack:home-and-interiors/doormat': t(
        'elements.pack.names.homeAndInteriors.doormat',
        'Doormat',
    ),
    'pack:home-and-interiors/wall-shelves': t(
        'elements.pack.names.homeAndInteriors.wallShelves',
        'Wall shelves',
    ),
    'pack:home-and-interiors/window-blinds': t(
        'elements.pack.names.homeAndInteriors.windowBlinds',
        'Window blinds',
    ),
    'pack:home-and-interiors/folded-blankets': t(
        'elements.pack.names.homeAndInteriors.foldedBlankets',
        'Folded blankets',
    ),
    'pack:home-and-interiors/shoe-rack': t(
        'elements.pack.names.homeAndInteriors.shoeRack',
        'Shoe rack',
    ),
    'pack:home-and-interiors/bay-window': t(
        'elements.pack.names.homeAndInteriors.bayWindow',
        'Bay window',
    ),
    'pack:home-and-interiors/sliding-glass-door': t(
        'elements.pack.names.homeAndInteriors.slidingGlassDoor',
        'Sliding glass door',
    ),
    'pack:home-and-interiors/shower-stall': t(
        'elements.pack.names.homeAndInteriors.showerStall',
        'Shower stall',
    ),
    'pack:home-and-interiors/vanity-mirror-and-sink': t(
        'elements.pack.names.homeAndInteriors.vanityMirrorAndSink',
        'Vanity mirror and sink',
    ),
    'pack:home-and-interiors/curtain-divider': t(
        'elements.pack.names.homeAndInteriors.curtainDivider',
        'Curtain divider',
    ),
    'pack:home-and-interiors/window': t(
        'elements.pack.names.homeAndInteriors.window',
        'Window',
    ),
    'pack:home-and-interiors/door': t(
        'elements.pack.names.homeAndInteriors.door',
        'Door',
    ),
    'pack:home-and-interiors/elevator': t(
        'elements.pack.names.homeAndInteriors.elevator',
        'Elevator',
    ),
    'pack:home-and-interiors/vacuum-cleaner': t(
        'elements.pack.names.homeAndInteriors.vacuumCleaner',
        'Vacuum cleaner',
    ),
    'pack:home-and-interiors/wash-machine': t(
        'elements.pack.names.homeAndInteriors.washMachine',
        'Wash machine',
    ),
    'pack:home-and-interiors/shower-head': t(
        'elements.pack.names.homeAndInteriors.showerHead',
        'Shower head',
    ),
    'pack:home-and-interiors/toilet': t(
        'elements.pack.names.homeAndInteriors.toilet',
        'Toilet',
    ),
    'pack:home-and-interiors/toilet-paper': t(
        'elements.pack.names.homeAndInteriors.toiletPaper',
        'Toilet paper',
    ),
    'pack:home-and-interiors/air-conditioning': t(
        'elements.pack.names.homeAndInteriors.airConditioning',
        'Air conditioning',
    ),
    'pack:home-and-interiors/desk-lamp': t(
        'elements.pack.names.homeAndInteriors.deskLamp',
        'Desk lamp',
    ),
    'pack:home-and-interiors/boiler': t(
        'elements.pack.names.homeAndInteriors.boiler',
        'Boiler',
    ),
    'pack:home-and-interiors/alarm-smoke': t(
        'elements.pack.names.homeAndInteriors.alarmSmoke',
        'Alarm smoke',
    ),
    'pack:home-and-interiors/bucket': t(
        'elements.pack.names.homeAndInteriors.bucket',
        'Bucket',
    ),
    'pack:home-and-interiors/door-handle': t(
        'elements.pack.names.homeAndInteriors.doorHandle',
        'Door handle',
    ),
    'pack:home-and-interiors/bulb': t(
        'elements.pack.names.homeAndInteriors.bulb',
        'Bulb',
    ),
    'pack:home-and-interiors/dome-light': t(
        'elements.pack.names.homeAndInteriors.domeLight',
        'Dome light',
    ),
    'pack:home-and-interiors/candle': t(
        'elements.pack.names.homeAndInteriors.candle',
        'Candle',
    ),
    'pack:home-and-interiors/electric-iron': t(
        'elements.pack.names.homeAndInteriors.electricIron',
        'Electric iron',
    ),
    'pack:home-and-interiors/electronic-door-lock': t(
        'elements.pack.names.homeAndInteriors.electronicDoorLock',
        'Electronic door lock',
    ),
    'pack:home-and-interiors/door-hanger': t(
        'elements.pack.names.homeAndInteriors.doorHanger',
        'Door hanger',
    ),
    'pack:kitchen-and-dining/kitchen-sink': t(
        'elements.pack.names.kitchenAndDining.kitchenSink',
        'Kitchen sink',
    ),
    'pack:kitchen-and-dining/kitchen-island': t(
        'elements.pack.names.kitchenAndDining.kitchenIsland',
        'Kitchen island',
    ),
    'pack:kitchen-and-dining/range-hood': t(
        'elements.pack.names.kitchenAndDining.rangeHood',
        'Range hood',
    ),
    'pack:kitchen-and-dining/stovetop': t(
        'elements.pack.names.kitchenAndDining.stovetop',
        'Stovetop',
    ),
    'pack:kitchen-and-dining/refrigerator': t(
        'elements.pack.names.kitchenAndDining.refrigerator',
        'Refrigerator',
    ),
    'pack:kitchen-and-dining/wall-oven': t(
        'elements.pack.names.kitchenAndDining.wallOven',
        'Wall oven',
    ),
    'pack:kitchen-and-dining/dishwasher': t(
        'elements.pack.names.kitchenAndDining.dishwasher',
        'Dishwasher',
    ),
    'pack:kitchen-and-dining/dining-plate-and-fork': t(
        'elements.pack.names.kitchenAndDining.diningPlateAndFork',
        'Dining plate and fork',
    ),
    'pack:kitchen-and-dining/covered-serving-dish': t(
        'elements.pack.names.kitchenAndDining.coveredServingDish',
        'Covered serving dish',
    ),
    'pack:kitchen-and-dining/coffee-pot': t(
        'elements.pack.names.kitchenAndDining.coffeePot',
        'Coffee pot',
    ),
    'pack:kitchen-and-dining/chef-knife-and-board': t(
        'elements.pack.names.kitchenAndDining.chefKnifeAndBoard',
        'Chef knife and board',
    ),
    'pack:kitchen-and-dining/teapot': t(
        'elements.pack.names.kitchenAndDining.teapot',
        'Teapot',
    ),
    'pack:kitchen-and-dining/whisk': t(
        'elements.pack.names.kitchenAndDining.whisk',
        'Whisk',
    ),
    'pack:kitchen-and-dining/mug': t(
        'elements.pack.names.kitchenAndDining.mug',
        'Mug',
    ),
    'pack:kitchen-and-dining/salt': t(
        'elements.pack.names.kitchenAndDining.salt',
        'Salt',
    ),
    'pack:kitchen-and-dining/blender': t(
        'elements.pack.names.kitchenAndDining.blender',
        'Blender',
    ),
    'pack:kitchen-and-dining/microwave': t(
        'elements.pack.names.kitchenAndDining.microwave',
        'Microwave',
    ),
    'pack:kitchen-and-dining/coffee-machine': t(
        'elements.pack.names.kitchenAndDining.coffeeMachine',
        'Coffee machine',
    ),
    'pack:kitchen-and-dining/cooking-pot': t(
        'elements.pack.names.kitchenAndDining.cookingPot',
        'Cooking pot',
    ),
    'pack:kitchen-and-dining/kettle-one': t(
        'elements.pack.names.kitchenAndDining.kettleOne',
        'Kettle one',
    ),
    'pack:kitchen-and-dining/kitchen-knife': t(
        'elements.pack.names.kitchenAndDining.kitchenKnife',
        'Kitchen knife',
    ),
    'pack:kitchen-and-dining/oven-tray': t(
        'elements.pack.names.kitchenAndDining.ovenTray',
        'Oven tray',
    ),
    'pack:kitchen-and-dining/chopping-board': t(
        'elements.pack.names.kitchenAndDining.choppingBoard',
        'Chopping board',
    ),
    'pack:kitchen-and-dining/barbecue': t(
        'elements.pack.names.kitchenAndDining.barbecue',
        'Barbecue',
    ),
    'pack:kitchen-and-dining/bottle': t(
        'elements.pack.names.kitchenAndDining.bottle',
        'Bottle',
    ),
    'pack:kitchen-and-dining/bread-machine': t(
        'elements.pack.names.kitchenAndDining.breadMachine',
        'Bread machine',
    ),
    'pack:kitchen-and-dining/bowl-chopsticks': t(
        'elements.pack.names.kitchenAndDining.bowlChopsticks',
        'Bowl chopsticks',
    ),
    'pack:kitchen-and-dining/chafing-dish': t(
        'elements.pack.names.kitchenAndDining.chafingDish',
        'Chafing dish',
    ),
    'pack:kitchen-and-dining/bowl-spoon': t(
        'elements.pack.names.kitchenAndDining.bowlSpoon',
        'Bowl spoon',
    ),
    'pack:kitchen-and-dining/bowl': t(
        'elements.pack.names.kitchenAndDining.bowl',
        'Bowl',
    ),
    'pack:kitchen-and-dining/chopsticks-fork': t(
        'elements.pack.names.kitchenAndDining.chopsticksFork',
        'Chopsticks fork',
    ),
    'pack:kitchen-and-dining/chef-hat': t(
        'elements.pack.names.kitchenAndDining.chefHat',
        'Chef hat',
    ),
    'pack:kitchen-and-dining/cooker': t(
        'elements.pack.names.kitchenAndDining.cooker',
        'Cooker',
    ),
    'pack:kitchen-and-dining/cup': t(
        'elements.pack.names.kitchenAndDining.cup',
        'Cup',
    ),
    'pack:kitchen-and-dining/fork-spoon': t(
        'elements.pack.names.kitchenAndDining.forkSpoon',
        'Fork spoon',
    ),
    'pack:kitchen-and-dining/fridge': t(
        'elements.pack.names.kitchenAndDining.fridge',
        'Fridge',
    ),
    'pack:kitchen-and-dining/glove': t(
        'elements.pack.names.kitchenAndDining.glove',
        'Glove',
    ),
    'pack:kitchen-and-dining/glass-champagne': t(
        'elements.pack.names.kitchenAndDining.glassChampagne',
        'Glass champagne',
    ),
    'pack:kitchen-and-dining/goblet': t(
        'elements.pack.names.kitchenAndDining.goblet',
        'Goblet',
    ),
    'pack:kitchen-and-dining/glass-cocktail': t(
        'elements.pack.names.kitchenAndDining.glassCocktail',
        'Glass cocktail',
    ),
    'pack:kitchen-and-dining/hot-pot': t(
        'elements.pack.names.kitchenAndDining.hotPot',
        'Hot pot',
    ),
    'pack:kitchen-and-dining/glass-full': t(
        'elements.pack.names.kitchenAndDining.glassFull',
        'Glass full',
    ),
    'pack:kitchen-and-dining/glass-gin': t(
        'elements.pack.names.kitchenAndDining.glassGin',
        'Glass gin',
    ),
    'pack:kitchen-and-dining/glass': t(
        'elements.pack.names.kitchenAndDining.glass',
        'Glass',
    ),
    'pack:kitchen-and-dining/knife-fork': t(
        'elements.pack.names.kitchenAndDining.knifeFork',
        'Knife fork',
    ),
    'pack:food-and-drink/bagged-groceries': t(
        'elements.pack.names.foodAndDrink.baggedGroceries',
        'Bagged groceries',
    ),
    'pack:food-and-drink/sushi-rolls': t(
        'elements.pack.names.foodAndDrink.sushiRolls',
        'Sushi rolls',
    ),
    'pack:food-and-drink/bottle-and-glass': t(
        'elements.pack.names.foodAndDrink.bottleAndGlass',
        'Bottle and glass',
    ),
    'pack:food-and-drink/fried-rice-bowl': t(
        'elements.pack.names.foodAndDrink.friedRiceBowl',
        'Fried rice bowl',
    ),
    'pack:food-and-drink/sandwich-half': t(
        'elements.pack.names.foodAndDrink.sandwichHalf',
        'Sandwich half',
    ),
    'pack:food-and-drink/tomato': t(
        'elements.pack.names.foodAndDrink.tomato',
        'Tomato',
    ),
    'pack:food-and-drink/watermelon': t(
        'elements.pack.names.foodAndDrink.watermelon',
        'Watermelon',
    ),
    'pack:food-and-drink/pizza': t(
        'elements.pack.names.foodAndDrink.pizza',
        'Pizza',
    ),
    'pack:food-and-drink/burger': t(
        'elements.pack.names.foodAndDrink.burger',
        'Burger',
    ),
    'pack:food-and-drink/apple': t(
        'elements.pack.names.foodAndDrink.apple',
        'Apple',
    ),
    'pack:food-and-drink/carrot': t(
        'elements.pack.names.foodAndDrink.carrot',
        'Carrot',
    ),
    'pack:food-and-drink/soup': t(
        'elements.pack.names.foodAndDrink.soup',
        'Soup',
    ),
    'pack:food-and-drink/sausage': t(
        'elements.pack.names.foodAndDrink.sausage',
        'Sausage',
    ),
    'pack:food-and-drink/salad': t(
        'elements.pack.names.foodAndDrink.salad',
        'Salad',
    ),
    'pack:food-and-drink/birthday-cake': t(
        'elements.pack.names.foodAndDrink.birthdayCake',
        'Birthday cake',
    ),
    'pack:food-and-drink/avocado': t(
        'elements.pack.names.foodAndDrink.avocado',
        'Avocado',
    ),
    'pack:food-and-drink/canned-fruit': t(
        'elements.pack.names.foodAndDrink.cannedFruit',
        'Canned fruit',
    ),
    'pack:food-and-drink/baguette': t(
        'elements.pack.names.foodAndDrink.baguette',
        'Baguette',
    ),
    'pack:food-and-drink/chicken': t(
        'elements.pack.names.foodAndDrink.chicken',
        'Chicken',
    ),
    'pack:food-and-drink/banana': t(
        'elements.pack.names.foodAndDrink.banana',
        'Banana',
    ),
    'pack:food-and-drink/chicken-leg': t(
        'elements.pack.names.foodAndDrink.chickenLeg',
        'Chicken leg',
    ),
    'pack:food-and-drink/beer': t(
        'elements.pack.names.foodAndDrink.beer',
        'Beer',
    ),
    'pack:food-and-drink/chili': t(
        'elements.pack.names.foodAndDrink.chili',
        'Chili',
    ),
    'pack:food-and-drink/bone': t(
        'elements.pack.names.foodAndDrink.bone',
        'Bone',
    ),
    'pack:food-and-drink/cola': t(
        'elements.pack.names.foodAndDrink.cola',
        'Cola',
    ),
    'pack:food-and-drink/bread': t(
        'elements.pack.names.foodAndDrink.bread',
        'Bread',
    ),
    'pack:food-and-drink/crab': t(
        'elements.pack.names.foodAndDrink.crab',
        'Crab',
    ),
    'pack:food-and-drink/bubble-tea': t(
        'elements.pack.names.foodAndDrink.bubbleTea',
        'Bubble tea',
    ),
    'pack:food-and-drink/croissant': t(
        'elements.pack.names.foodAndDrink.croissant',
        'Croissant',
    ),
    'pack:food-and-drink/doughnut': t(
        'elements.pack.names.foodAndDrink.doughnut',
        'Doughnut',
    ),
    'pack:food-and-drink/cake-roll': t(
        'elements.pack.names.foodAndDrink.cakeRoll',
        'Cake roll',
    ),
    'pack:food-and-drink/eggplant': t(
        'elements.pack.names.foodAndDrink.eggplant',
        'Eggplant',
    ),
    'pack:food-and-drink/cake': t(
        'elements.pack.names.foodAndDrink.cake',
        'Cake',
    ),
    'pack:food-and-drink/french-fries': t(
        'elements.pack.names.foodAndDrink.frenchFries',
        'French fries',
    ),
    'pack:food-and-drink/candy': t(
        'elements.pack.names.foodAndDrink.candy',
        'Candy',
    ),
    'pack:food-and-drink/garlic': t(
        'elements.pack.names.foodAndDrink.garlic',
        'Garlic',
    ),
    'pack:food-and-drink/carambola': t(
        'elements.pack.names.foodAndDrink.carambola',
        'Carambola',
    ),
    'pack:food-and-drink/honey': t(
        'elements.pack.names.foodAndDrink.honey',
        'Honey',
    ),
    'pack:food-and-drink/juice': t(
        'elements.pack.names.foodAndDrink.juice',
        'Juice',
    ),
    'pack:food-and-drink/cheese': t(
        'elements.pack.names.foodAndDrink.cheese',
        'Cheese',
    ),
    'pack:food-and-drink/liqueur': t(
        'elements.pack.names.foodAndDrink.liqueur',
        'Liqueur',
    ),
    'pack:food-and-drink/cherry': t(
        'elements.pack.names.foodAndDrink.cherry',
        'Cherry',
    ),
    'pack:food-and-drink/macadamia-nut': t(
        'elements.pack.names.foodAndDrink.macadamiaNut',
        'Macadamia nut',
    ),
    'pack:food-and-drink/chocolate': t(
        'elements.pack.names.foodAndDrink.chocolate',
        'Chocolate',
    ),
    'pack:food-and-drink/noodles': t(
        'elements.pack.names.foodAndDrink.noodles',
        'Noodles',
    ),
    'pack:food-and-drink/coffee': t(
        'elements.pack.names.foodAndDrink.coffee',
        'Coffee',
    ),
    'pack:food-and-drink/orange': t(
        'elements.pack.names.foodAndDrink.orange',
        'Orange',
    ),
    'pack:food-and-drink/cookie': t(
        'elements.pack.names.foodAndDrink.cookie',
        'Cookie',
    ),
    'pack:food-and-drink/peach': t(
        'elements.pack.names.foodAndDrink.peach',
        'Peach',
    ),
    'pack:food-and-drink/dumpling': t(
        'elements.pack.names.foodAndDrink.dumpling',
        'Dumpling',
    ),
    'pack:food-and-drink/pear': t(
        'elements.pack.names.foodAndDrink.pear',
        'Pear',
    ),
    'pack:food-and-drink/egg-cracked': t(
        'elements.pack.names.foodAndDrink.eggCracked',
        'Egg cracked',
    ),
    'pack:food-and-drink/peas': t(
        'elements.pack.names.foodAndDrink.peas',
        'Peas',
    ),
    'pack:food-and-drink/egg-fried': t(
        'elements.pack.names.foodAndDrink.eggFried',
        'Egg fried',
    ),
    'pack:food-and-drink/pineapple': t(
        'elements.pack.names.foodAndDrink.pineapple',
        'Pineapple',
    ),
    'pack:food-and-drink/egg': t('elements.pack.names.foodAndDrink.egg', 'Egg'),
    'pack:food-and-drink/popcorn': t(
        'elements.pack.names.foodAndDrink.popcorn',
        'Popcorn',
    ),
    'pack:food-and-drink/eggs': t(
        'elements.pack.names.foodAndDrink.eggs',
        'Eggs',
    ),
    'pack:food-and-drink/pumpkin': t(
        'elements.pack.names.foodAndDrink.pumpkin',
        'Pumpkin',
    ),
    'pack:food-and-drink/grape': t(
        'elements.pack.names.foodAndDrink.grape',
        'Grape',
    ),
    'pack:food-and-drink/radish': t(
        'elements.pack.names.foodAndDrink.radish',
        'Radish',
    ),
    'pack:food-and-drink/ice-cream': t(
        'elements.pack.names.foodAndDrink.iceCream',
        'Ice cream',
    ),
    'pack:food-and-drink/rice': t(
        'elements.pack.names.foodAndDrink.rice',
        'Rice',
    ),
    'pack:food-and-drink/lemon': t(
        'elements.pack.names.foodAndDrink.lemon',
        'Lemon',
    ),
    'pack:food-and-drink/sandwich': t(
        'elements.pack.names.foodAndDrink.sandwich',
        'Sandwich',
    ),
    'pack:tools-and-workshop/hand-saw': t(
        'elements.pack.names.toolsAndWorkshop.handSaw',
        'Hand saw',
    ),
    'pack:tools-and-workshop/mallet': t(
        'elements.pack.names.toolsAndWorkshop.mallet',
        'Mallet',
    ),
    'pack:tools-and-workshop/workbench': t(
        'elements.pack.names.toolsAndWorkshop.workbench',
        'Workbench',
    ),
    'pack:tools-and-workshop/utility-ladder': t(
        'elements.pack.names.toolsAndWorkshop.utilityLadder',
        'Utility ladder',
    ),
    'pack:tools-and-workshop/step-ladder': t(
        'elements.pack.names.toolsAndWorkshop.stepLadder',
        'Step ladder',
    ),
    'pack:tools-and-workshop/toolbox': t(
        'elements.pack.names.toolsAndWorkshop.toolbox',
        'Toolbox',
    ),
    'pack:tools-and-workshop/paint-can': t(
        'elements.pack.names.toolsAndWorkshop.paintCan',
        'Paint can',
    ),
    'pack:tools-and-workshop/paint-roller': t(
        'elements.pack.names.toolsAndWorkshop.paintRoller',
        'Paint roller',
    ),
    'pack:tools-and-workshop/garden-rake': t(
        'elements.pack.names.toolsAndWorkshop.gardenRake',
        'Garden rake',
    ),
    'pack:tools-and-workshop/wheelbarrow': t(
        'elements.pack.names.toolsAndWorkshop.wheelbarrow',
        'Wheelbarrow',
    ),
    'pack:tools-and-workshop/garden-hose': t(
        'elements.pack.names.toolsAndWorkshop.gardenHose',
        'Garden hose',
    ),
    'pack:tools-and-workshop/watering-can': t(
        'elements.pack.names.toolsAndWorkshop.wateringCan',
        'Watering can',
    ),
    'pack:tools-and-workshop/sandbag-stack': t(
        'elements.pack.names.toolsAndWorkshop.sandbagStack',
        'Sandbag stack',
    ),
    'pack:tools-and-workshop/road-barrier': t(
        'elements.pack.names.toolsAndWorkshop.roadBarrier',
        'Road barrier',
    ),
    'pack:tools-and-workshop/color-card': t(
        'elements.pack.names.toolsAndWorkshop.colorCard',
        'Color card',
    ),
    'pack:tools-and-workshop/scissors': t(
        'elements.pack.names.toolsAndWorkshop.scissors',
        'Scissors',
    ),
    'pack:tools-and-workshop/shovel': t(
        'elements.pack.names.toolsAndWorkshop.shovel',
        'Shovel',
    ),
    'pack:tools-and-workshop/trowel': t(
        'elements.pack.names.toolsAndWorkshop.trowel',
        'Trowel',
    ),
    'pack:tools-and-workshop/tape-measure': t(
        'elements.pack.names.toolsAndWorkshop.tapeMeasure',
        'Tape measure',
    ),
    'pack:tools-and-workshop/screwdriver': t(
        'elements.pack.names.toolsAndWorkshop.screwdriver',
        'Screwdriver',
    ),
    'pack:tools-and-workshop/spanner': t(
        'elements.pack.names.toolsAndWorkshop.spanner',
        'Spanner',
    ),
    'pack:tools-and-workshop/electric-drill': t(
        'elements.pack.names.toolsAndWorkshop.electricDrill',
        'Electric drill',
    ),
    'pack:tools-and-workshop/hammer': t(
        'elements.pack.names.toolsAndWorkshop.hammer',
        'Hammer',
    ),
    'pack:tools-and-workshop/paint': t(
        'elements.pack.names.toolsAndWorkshop.paint',
        'Paint',
    ),
    'pack:tools-and-workshop/palette': t(
        'elements.pack.names.toolsAndWorkshop.palette',
        'Palette',
    ),
    'pack:tools-and-workshop/chisel': t(
        'elements.pack.names.toolsAndWorkshop.chisel',
        'Chisel',
    ),
    'pack:tools-and-workshop/barrel': t(
        'elements.pack.names.toolsAndWorkshop.barrel',
        'Barrel',
    ),
    'pack:tools-and-workshop/barrier-block': t(
        'elements.pack.names.toolsAndWorkshop.barrierBlock',
        'Barrier block',
    ),
    'pack:tools-and-workshop/compass': t(
        'elements.pack.names.toolsAndWorkshop.compass',
        'Compass',
    ),
    'pack:tools-and-workshop/blade': t(
        'elements.pack.names.toolsAndWorkshop.blade',
        'Blade',
    ),
    'pack:tools-and-workshop/bolt': t(
        'elements.pack.names.toolsAndWorkshop.bolt',
        'Bolt',
    ),
    'pack:tools-and-workshop/engineering-vehicle': t(
        'elements.pack.names.toolsAndWorkshop.engineeringVehicle',
        'Engineering vehicle',
    ),
    'pack:tools-and-workshop/brush': t(
        'elements.pack.names.toolsAndWorkshop.brush',
        'Brush',
    ),
    'pack:tools-and-workshop/fire-extinguisher-one': t(
        'elements.pack.names.toolsAndWorkshop.fireExtinguisherOne',
        'Fire extinguisher one',
    ),
    'pack:tools-and-workshop/bucket-droplet': t(
        'elements.pack.names.toolsAndWorkshop.bucketDroplet',
        'Bucket droplet',
    ),
    'pack:tools-and-workshop/gas': t(
        'elements.pack.names.toolsAndWorkshop.gas',
        'Gas',
    ),
    'pack:tools-and-workshop/hammer-and-anvil': t(
        'elements.pack.names.toolsAndWorkshop.hammerAndAnvil',
        'Hammer and anvil',
    ),
    'pack:tools-and-workshop/industrial-scales': t(
        'elements.pack.names.toolsAndWorkshop.industrialScales',
        'Industrial scales',
    ),
    'pack:tools-and-workshop/hammer-drill': t(
        'elements.pack.names.toolsAndWorkshop.hammerDrill',
        'Hammer drill',
    ),
    'pack:tools-and-workshop/ladder-one': t(
        'elements.pack.names.toolsAndWorkshop.ladderOne',
        'Ladder one',
    ),
    'pack:tools-and-workshop/magnet': t(
        'elements.pack.names.toolsAndWorkshop.magnet',
        'Magnet',
    ),
    'pack:tools-and-workshop/land-surveying': t(
        'elements.pack.names.toolsAndWorkshop.landSurveying',
        'Land surveying',
    ),
    'pack:tools-and-workshop/needle-thread': t(
        'elements.pack.names.toolsAndWorkshop.needleThread',
        'Needle thread',
    ),
    'pack:health-and-emergency/wheeled-stretcher': t(
        'elements.pack.names.healthAndEmergency.wheeledStretcher',
        'Wheeled stretcher',
    ),
    'pack:health-and-emergency/oxygen-cylinder': t(
        'elements.pack.names.healthAndEmergency.oxygenCylinder',
        'Oxygen cylinder',
    ),
    'pack:health-and-emergency/oxygen-mask': t(
        'elements.pack.names.healthAndEmergency.oxygenMask',
        'Oxygen mask',
    ),
    'pack:health-and-emergency/hospital-curtain': t(
        'elements.pack.names.healthAndEmergency.hospitalCurtain',
        'Hospital curtain',
    ),
    'pack:health-and-emergency/iv-stand': t(
        'elements.pack.names.healthAndEmergency.ivStand',
        'IV stand',
    ),
    'pack:health-and-emergency/defibrillator': t(
        'elements.pack.names.healthAndEmergency.defibrillator',
        'Defibrillator',
    ),
    'pack:health-and-emergency/ice-pack': t(
        'elements.pack.names.healthAndEmergency.icePack',
        'Ice pack',
    ),
    'pack:health-and-emergency/safety-helmet-front': t(
        'elements.pack.names.healthAndEmergency.safetyHelmetFront',
        'Safety helmet front',
    ),
    'pack:health-and-emergency/stethoscope': t(
        'elements.pack.names.healthAndEmergency.stethoscope',
        'Stethoscope',
    ),
    'pack:health-and-emergency/thermometer': t(
        'elements.pack.names.healthAndEmergency.thermometer',
        'Thermometer',
    ),
    'pack:health-and-emergency/pills': t(
        'elements.pack.names.healthAndEmergency.pills',
        'Pills',
    ),
    'pack:health-and-emergency/medicine-syrup': t(
        'elements.pack.names.healthAndEmergency.medicineSyrup',
        'Medicine syrup',
    ),
    'pack:health-and-emergency/nurse': t(
        'elements.pack.names.healthAndEmergency.nurse',
        'Nurse',
    ),
    'pack:health-and-emergency/first-aid-kit': t(
        'elements.pack.names.healthAndEmergency.firstAidKit',
        'First aid kit',
    ),
    'pack:health-and-emergency/vaccine-bottle': t(
        'elements.pack.names.healthAndEmergency.vaccineBottle',
        'Vaccine bottle',
    ),
    'pack:health-and-emergency/lungs': t(
        'elements.pack.names.healthAndEmergency.lungs',
        'Lungs',
    ),
    'pack:health-and-emergency/prescription': t(
        'elements.pack.names.healthAndEmergency.prescription',
        'Prescription',
    ),
    'pack:health-and-emergency/skull': t(
        'elements.pack.names.healthAndEmergency.skull',
        'Skull',
    ),
    'pack:health-and-emergency/microscope': t(
        'elements.pack.names.healthAndEmergency.microscope',
        'Microscope',
    ),
    'pack:health-and-emergency/bandage': t(
        'elements.pack.names.healthAndEmergency.bandage',
        'Bandage',
    ),
    'pack:health-and-emergency/accessible': t(
        'elements.pack.names.healthAndEmergency.accessible',
        'Accessible',
    ),
    'pack:health-and-emergency/cardioelectric': t(
        'elements.pack.names.healthAndEmergency.cardioelectric',
        'Cardioelectric',
    ),
    'pack:health-and-emergency/cuvette': t(
        'elements.pack.names.healthAndEmergency.cuvette',
        'Cuvette',
    ),
    'pack:health-and-emergency/blind': t(
        'elements.pack.names.healthAndEmergency.blind',
        'Blind',
    ),
    'pack:health-and-emergency/ecg': t(
        'elements.pack.names.healthAndEmergency.ecg',
        'ECG',
    ),
    'pack:health-and-emergency/brain': t(
        'elements.pack.names.healthAndEmergency.brain',
        'Brain',
    ),
    'pack:health-and-emergency/eeg': t(
        'elements.pack.names.healthAndEmergency.eeg',
        'EEG',
    ),
    'pack:health-and-emergency/cane': t(
        'elements.pack.names.healthAndEmergency.cane',
        'Cane',
    ),
    'pack:health-and-emergency/experiment': t(
        'elements.pack.names.healthAndEmergency.experiment',
        'Experiment',
    ),
    'pack:health-and-emergency/crutches': t(
        'elements.pack.names.healthAndEmergency.crutches',
        'Crutches',
    ),
    'pack:health-and-emergency/experiment-one': t(
        'elements.pack.names.healthAndEmergency.experimentOne',
        'Experiment one',
    ),
    'pack:health-and-emergency/deaf': t(
        'elements.pack.names.healthAndEmergency.deaf',
        'Deaf',
    ),
    'pack:health-and-emergency/fire-extinguisher': t(
        'elements.pack.names.healthAndEmergency.fireExtinguisher',
        'Fire extinguisher',
    ),
    'pack:health-and-emergency/dental': t(
        'elements.pack.names.healthAndEmergency.dental',
        'Dental',
    ),
    'pack:health-and-emergency/gauze': t(
        'elements.pack.names.healthAndEmergency.gauze',
        'Gauze',
    ),
    'pack:health-and-emergency/disabled-2': t(
        'elements.pack.names.healthAndEmergency.disabled2',
        'Disabled 2',
    ),
    'pack:health-and-emergency/germs': t(
        'elements.pack.names.healthAndEmergency.germs',
        'Germs',
    ),
    'pack:health-and-emergency/dna': t(
        'elements.pack.names.healthAndEmergency.dna',
        'DNA',
    ),
    'pack:health-and-emergency/hospital-bed': t(
        'elements.pack.names.healthAndEmergency.hospitalBed',
        'Hospital bed',
    ),
    'pack:health-and-emergency/ear': t(
        'elements.pack.names.healthAndEmergency.ear',
        'Ear',
    ),
    'pack:health-and-emergency/infusion': t(
        'elements.pack.names.healthAndEmergency.infusion',
        'Infusion',
    ),
    'pack:health-and-emergency/emergency-bed': t(
        'elements.pack.names.healthAndEmergency.emergencyBed',
        'Emergency bed',
    ),
    'pack:health-and-emergency/injection': t(
        'elements.pack.names.healthAndEmergency.injection',
        'Injection',
    ),
    'pack:health-and-emergency/eyeglass': t(
        'elements.pack.names.healthAndEmergency.eyeglass',
        'Eyeglass',
    ),
    'pack:health-and-emergency/medical-case': t(
        'elements.pack.names.healthAndEmergency.medicalCase',
        'Medical case',
    ),
    'pack:health-and-emergency/face-mask': t(
        'elements.pack.names.healthAndEmergency.faceMask',
        'Face mask',
    ),
    'pack:health-and-emergency/medical-files': t(
        'elements.pack.names.healthAndEmergency.medicalFiles',
        'Medical files',
    ),
    'pack:people-and-poses/person-standing-front': t(
        'elements.pack.names.peopleAndPoses.personStandingFront',
        'Person standing front',
    ),
    'pack:people-and-poses/person-sitting-side': t(
        'elements.pack.names.peopleAndPoses.personSittingSide',
        'Person sitting side',
    ),
    'pack:people-and-poses/person-walking-side': t(
        'elements.pack.names.peopleAndPoses.personWalkingSide',
        'Person walking side',
    ),
    'pack:people-and-poses/person-hands-raised': t(
        'elements.pack.names.peopleAndPoses.personHandsRaised',
        'Person hands raised',
    ),
    'pack:people-and-poses/person-kneeling': t(
        'elements.pack.names.peopleAndPoses.personKneeling',
        'Person kneeling',
    ),
    'pack:people-and-poses/person-pointing': t(
        'elements.pack.names.peopleAndPoses.personPointing',
        'Person pointing',
    ),
    'pack:people-and-poses/person-leaning-on-wall': t(
        'elements.pack.names.peopleAndPoses.personLeaningOnWall',
        'Person leaning on wall',
    ),
    'pack:people-and-poses/person-at-desk': t(
        'elements.pack.names.peopleAndPoses.personAtDesk',
        'Person at desk',
    ),
    'pack:people-and-poses/two-people-talking': t(
        'elements.pack.names.peopleAndPoses.twoPeopleTalking',
        'Two people talking',
    ),
    'pack:people-and-poses/person-lying-down': t(
        'elements.pack.names.peopleAndPoses.personLyingDown',
        'Person lying down',
    ),
    'pack:people-and-poses/person-dancing': t(
        'elements.pack.names.peopleAndPoses.personDancing',
        'Person dancing',
    ),
    'pack:people-and-poses/person-carrying-box': t(
        'elements.pack.names.peopleAndPoses.personCarryingBox',
        'Person carrying box',
    ),
    'pack:people-and-poses/person-reading': t(
        'elements.pack.names.peopleAndPoses.personReading',
        'Person reading',
    ),
    'pack:people-and-poses/person-climbing': t(
        'elements.pack.names.peopleAndPoses.personClimbing',
        'Person climbing',
    ),
    'pack:people-and-poses/person-looking-through-binoculars': t(
        'elements.pack.names.peopleAndPoses.personLookingThroughBinoculars',
        'Person looking through binoculars',
    ),
    'pack:people-and-poses/person-holding-umbrella': t(
        'elements.pack.names.peopleAndPoses.personHoldingUmbrella',
        'Person holding umbrella',
    ),
    'pack:people-and-poses/person-using-camera': t(
        'elements.pack.names.peopleAndPoses.personUsingCamera',
        'Person using camera',
    ),
    'pack:people-and-poses/group-seated-at-table': t(
        'elements.pack.names.peopleAndPoses.groupSeatedAtTable',
        'Group seated at table',
    ),
    'pack:people-and-poses/person-wheeling-suitcase': t(
        'elements.pack.names.peopleAndPoses.personWheelingSuitcase',
        'Person wheeling suitcase',
    ),
    'pack:people-and-poses/walk': t(
        'elements.pack.names.peopleAndPoses.walk',
        'Walk',
    ),
    'pack:people-and-poses/run': t(
        'elements.pack.names.peopleAndPoses.run',
        'Run',
    ),
    'pack:people-and-poses/swimming': t(
        'elements.pack.names.peopleAndPoses.swimming',
        'Swimming',
    ),
    'pack:people-and-poses/yoga': t(
        'elements.pack.names.peopleAndPoses.yoga',
        'Yoga',
    ),
    'pack:people-and-poses/user-business': t(
        'elements.pack.names.peopleAndPoses.userBusiness',
        'User business',
    ),
    'pack:people-and-poses/stretching-2': t(
        'elements.pack.names.peopleAndPoses.stretching2',
        'Stretching 2',
    ),
    'pack:people-and-poses/person-sleeping': t(
        'elements.pack.names.peopleAndPoses.personSleeping',
        'Person sleeping',
    ),
    'pack:people-and-poses/skateboarding': t(
        'elements.pack.names.peopleAndPoses.skateboarding',
        'Skateboarding',
    ),
    'pack:people-and-poses/roller-skating': t(
        'elements.pack.names.peopleAndPoses.rollerSkating',
        'Roller skating',
    ),
    'pack:people-and-poses/trekking': t(
        'elements.pack.names.peopleAndPoses.trekking',
        'Trekking',
    ),
    'pack:people-and-poses/scuba-diving': t(
        'elements.pack.names.peopleAndPoses.scubaDiving',
        'Scuba diving',
    ),
    'pack:people-and-poses/acrobatic': t(
        'elements.pack.names.peopleAndPoses.acrobatic',
        'Acrobatic',
    ),
    'pack:people-and-poses/baby-face': t(
        'elements.pack.names.peopleAndPoses.babyFace',
        'Baby face',
    ),
    'pack:people-and-poses/baby-carriage': t(
        'elements.pack.names.peopleAndPoses.babyCarriage',
        'Baby carriage',
    ),
    'pack:people-and-poses/boy': t(
        'elements.pack.names.peopleAndPoses.boy',
        'Boy',
    ),
    'pack:people-and-poses/cliff-jumping': t(
        'elements.pack.names.peopleAndPoses.cliffJumping',
        'Cliff jumping',
    ),
    'pack:people-and-poses/child-with-pacifier': t(
        'elements.pack.names.peopleAndPoses.childWithPacifier',
        'Child with pacifier',
    ),
    'pack:people-and-poses/disabled': t(
        'elements.pack.names.peopleAndPoses.disabled',
        'Disabled',
    ),
    'pack:people-and-poses/fall': t(
        'elements.pack.names.peopleAndPoses.fall',
        'Fall',
    ),
    'pack:people-and-poses/cooperative-handshake': t(
        'elements.pack.names.peopleAndPoses.cooperativeHandshake',
        'Cooperative handshake',
    ),
    'pack:people-and-poses/friends': t(
        'elements.pack.names.peopleAndPoses.friends',
        'Friends',
    ),
    'pack:people-and-poses/crying-baby': t(
        'elements.pack.names.peopleAndPoses.cryingBaby',
        'Crying baby',
    ),
    'pack:people-and-poses/gymnastics': t(
        'elements.pack.names.peopleAndPoses.gymnastics',
        'Gymnastics',
    ),
    'pack:people-and-poses/family': t(
        'elements.pack.names.peopleAndPoses.family',
        'Family',
    ),
    'pack:people-and-poses/ice-skating': t(
        'elements.pack.names.peopleAndPoses.iceSkating',
        'Ice skating',
    ),
    'pack:people-and-poses/girl': t(
        'elements.pack.names.peopleAndPoses.girl',
        'Girl',
    ),
    'pack:people-and-poses/jump-rope': t(
        'elements.pack.names.peopleAndPoses.jumpRope',
        'Jump rope',
    ),
    'pack:people-and-poses/holding-hands': t(
        'elements.pack.names.peopleAndPoses.holdingHands',
        'Holding hands',
    ),
    'pack:people-and-poses/karate': t(
        'elements.pack.names.peopleAndPoses.karate',
        'Karate',
    ),
    'pack:people-and-poses/jump': t(
        'elements.pack.names.peopleAndPoses.jump',
        'Jump',
    ),
    'pack:animals/standing-dog': t(
        'elements.pack.names.animals.standingDog',
        'Standing dog',
    ),
    'pack:animals/standing-cat': t(
        'elements.pack.names.animals.standingCat',
        'Standing cat',
    ),
    'pack:animals/horse-side': t(
        'elements.pack.names.animals.horseSide',
        'Horse side',
    ),
    'pack:animals/bird-in-flight': t(
        'elements.pack.names.animals.birdInFlight',
        'Bird in flight',
    ),
    'pack:animals/fish-side': t(
        'elements.pack.names.animals.fishSide',
        'Fish side',
    ),
    'pack:animals/sheep-side': t(
        'elements.pack.names.animals.sheepSide',
        'Sheep side',
    ),
    'pack:animals/cow-side': t(
        'elements.pack.names.animals.cowSide',
        'Cow side',
    ),
    'pack:animals/duck-on-water': t(
        'elements.pack.names.animals.duckOnWater',
        'Duck on water',
    ),
    'pack:animals/tiger': t('elements.pack.names.animals.tiger', 'Tiger'),
    'pack:animals/snake': t('elements.pack.names.animals.snake', 'Snake'),
    'pack:animals/whale': t('elements.pack.names.animals.whale', 'Whale'),
    'pack:animals/sheep-head': t(
        'elements.pack.names.animals.sheepHead',
        'Sheep head',
    ),
    'pack:animals/bat': t('elements.pack.names.animals.bat', 'Bat'),
    'pack:animals/bear': t('elements.pack.names.animals.bear', 'Bear'),
    'pack:animals/bee': t('elements.pack.names.animals.bee', 'Bee'),
    'pack:animals/bird': t('elements.pack.names.animals.bird', 'Bird'),
    'pack:animals/butterfly': t(
        'elements.pack.names.animals.butterfly',
        'Butterfly',
    ),
    'pack:animals/rabbit': t('elements.pack.names.animals.rabbit', 'Rabbit'),
    'pack:animals/dog': t('elements.pack.names.animals.dog', 'Dog'),
    'pack:animals/cat': t('elements.pack.names.animals.cat', 'Cat'),
    'pack:animals/eagle': t('elements.pack.names.animals.eagle', 'Eagle'),
    'pack:animals/owl': t('elements.pack.names.animals.owl', 'Owl'),
    'pack:animals/deer': t('elements.pack.names.animals.deer', 'Deer'),
    'pack:animals/elephant': t(
        'elements.pack.names.animals.elephant',
        'Elephant',
    ),
    'pack:animals/dragon': t('elements.pack.names.animals.dragon', 'Dragon'),
    'pack:animals/fish-bone': t(
        'elements.pack.names.animals.fishBone',
        'Fish bone',
    ),
    'pack:animals/fish-hook': t(
        'elements.pack.names.animals.fishHook',
        'Fish hook',
    ),
    'pack:animals/horseshoe': t(
        'elements.pack.names.animals.horseshoe',
        'Horseshoe',
    ),
    'pack:animals/paw': t('elements.pack.names.animals.paw', 'Paw'),
    'pack:animals/pig': t('elements.pack.names.animals.pig', 'Pig'),
    'pack:animals/cow-head': t(
        'elements.pack.names.animals.cowHead',
        'Cow head',
    ),
    'pack:animals/snail': t('elements.pack.names.animals.snail', 'Snail'),
    'pack:animals/rooster': t('elements.pack.names.animals.rooster', 'Rooster'),
    'pack:animals/spider': t('elements.pack.names.animals.spider', 'Spider'),
    'pack:animals/dolphin': t('elements.pack.names.animals.dolphin', 'Dolphin'),
    'pack:animals/duck': t('elements.pack.names.animals.duck', 'Duck'),
    'pack:animals/tropical-fish': t(
        'elements.pack.names.animals.tropicalFish',
        'Tropical fish',
    ),
    'pack:animals/frog': t('elements.pack.names.animals.frog', 'Frog'),
    'pack:animals/hippo': t('elements.pack.names.animals.hippo', 'Hippo'),
    'pack:animals/koala-bear': t(
        'elements.pack.names.animals.koalaBear',
        'Koala bear',
    ),
    'pack:weather-and-space/moon-stars': t(
        'elements.pack.names.weatherAndSpace.moonStars',
        'Moon stars',
    ),
    'pack:weather-and-space/tornado': t(
        'elements.pack.names.weatherAndSpace.tornado',
        'Tornado',
    ),
    'pack:weather-and-space/wind': t(
        'elements.pack.names.weatherAndSpace.wind',
        'Wind',
    ),
    'pack:weather-and-space/sunrise': t(
        'elements.pack.names.weatherAndSpace.sunrise',
        'Sunrise',
    ),
    'pack:weather-and-space/sunset-2': t(
        'elements.pack.names.weatherAndSpace.sunset2',
        'Sunset 2',
    ),
    'pack:weather-and-space/rainbow': t(
        'elements.pack.names.weatherAndSpace.rainbow',
        'Rainbow',
    ),
    'pack:weather-and-space/cloud-snow': t(
        'elements.pack.names.weatherAndSpace.cloudSnow',
        'Cloud snow',
    ),
    'pack:weather-and-space/ufo': t(
        'elements.pack.names.weatherAndSpace.ufo',
        'UFO',
    ),
    'pack:weather-and-space/sun': t(
        'elements.pack.names.weatherAndSpace.sun',
        'Sun',
    ),
    'pack:weather-and-space/satellite': t(
        'elements.pack.names.weatherAndSpace.satellite',
        'Satellite',
    ),
    'pack:weather-and-space/alien': t(
        'elements.pack.names.weatherAndSpace.alien',
        'Alien',
    ),
    'pack:weather-and-space/cloudy-night': t(
        'elements.pack.names.weatherAndSpace.cloudyNight',
        'Cloudy night',
    ),
    'pack:weather-and-space/atom': t(
        'elements.pack.names.weatherAndSpace.atom',
        'Atom',
    ),
    'pack:weather-and-space/earth': t(
        'elements.pack.names.weatherAndSpace.earth',
        'Earth',
    ),
    'pack:weather-and-space/cloud-fog': t(
        'elements.pack.names.weatherAndSpace.cloudFog',
        'Cloud fog',
    ),
    'pack:weather-and-space/fireworks': t(
        'elements.pack.names.weatherAndSpace.fireworks',
        'Fireworks',
    ),
    'pack:weather-and-space/cloud-rain': t(
        'elements.pack.names.weatherAndSpace.cloudRain',
        'Cloud rain',
    ),
    'pack:weather-and-space/heavy-rain': t(
        'elements.pack.names.weatherAndSpace.heavyRain',
        'Heavy rain',
    ),
    'pack:weather-and-space/heavy-wind': t(
        'elements.pack.names.weatherAndSpace.heavyWind',
        'Heavy wind',
    ),
    'pack:weather-and-space/cloud-storm': t(
        'elements.pack.names.weatherAndSpace.cloudStorm',
        'Cloud storm',
    ),
    'pack:weather-and-space/sandstorm': t(
        'elements.pack.names.weatherAndSpace.sandstorm',
        'Sandstorm',
    ),
    'pack:weather-and-space/cloud': t(
        'elements.pack.names.weatherAndSpace.cloud',
        'Cloud',
    ),
    'pack:weather-and-space/snow': t(
        'elements.pack.names.weatherAndSpace.snow',
        'Snow',
    ),
    'pack:weather-and-space/comet': t(
        'elements.pack.names.weatherAndSpace.comet',
        'Comet',
    ),
    'pack:weather-and-space/snowman': t(
        'elements.pack.names.weatherAndSpace.snowman',
        'Snowman',
    ),
    'pack:weather-and-space/drop-circle': t(
        'elements.pack.names.weatherAndSpace.dropCircle',
        'Drop circle',
    ),
    'pack:weather-and-space/sunbath': t(
        'elements.pack.names.weatherAndSpace.sunbath',
        'Sunbath',
    ),
    'pack:weather-and-space/flame': t(
        'elements.pack.names.weatherAndSpace.flame',
        'Flame',
    ),
    'pack:weather-and-space/thunderstorm-one': t(
        'elements.pack.names.weatherAndSpace.thunderstormOne',
        'Thunderstorm one',
    ),
    'pack:weather-and-space/flare': t(
        'elements.pack.names.weatherAndSpace.flare',
        'Flare',
    ),
    'pack:weather-and-space/flood': t(
        'elements.pack.names.weatherAndSpace.flood',
        'Flood',
    ),
    'pack:weather-and-space/galaxy': t(
        'elements.pack.names.weatherAndSpace.galaxy',
        'Galaxy',
    ),
    'pack:weather-and-space/haze-moon': t(
        'elements.pack.names.weatherAndSpace.hazeMoon',
        'Haze moon',
    ),
    'pack:weather-and-space/haze': t(
        'elements.pack.names.weatherAndSpace.haze',
        'Haze',
    ),
    'pack:weather-and-space/meteor': t(
        'elements.pack.names.weatherAndSpace.meteor',
        'Meteor',
    ),
    'pack:weather-and-space/mist': t(
        'elements.pack.names.weatherAndSpace.mist',
        'Mist',
    ),
    'pack:weather-and-space/moon-2': t(
        'elements.pack.names.weatherAndSpace.moon2',
        'Moon 2',
    ),
    'pack:weather-and-space/orbit-vertical': t(
        'elements.pack.names.weatherAndSpace.orbitVertical',
        'Orbit vertical',
    ),
    'pack:weather-and-space/planet': t(
        'elements.pack.names.weatherAndSpace.planet',
        'Planet',
    ),
    'pack:weather-and-space/ripple': t(
        'elements.pack.names.weatherAndSpace.ripple',
        'Ripple',
    ),
    'pack:weather-and-space/snowflake': t(
        'elements.pack.names.weatherAndSpace.snowflake',
        'Snowflake',
    ),
    'pack:sports-and-games/trophy': t(
        'elements.pack.names.sportsAndGames.trophy',
        'Trophy',
    ),
    'pack:sports-and-games/treadmill': t(
        'elements.pack.names.sportsAndGames.treadmill',
        'Treadmill',
    ),
    'pack:sports-and-games/ping-pong': t(
        'elements.pack.names.sportsAndGames.pingPong',
        'Ping pong',
    ),
    'pack:sports-and-games/swimming-pool': t(
        'elements.pack.names.sportsAndGames.swimmingPool',
        'Swimming pool',
    ),
    'pack:sports-and-games/soccer-field': t(
        'elements.pack.names.sportsAndGames.soccerField',
        'Soccer field',
    ),
    'pack:sports-and-games/golf': t(
        'elements.pack.names.sportsAndGames.golf',
        'Golf',
    ),
    'pack:sports-and-games/sport-billiard': t(
        'elements.pack.names.sportsAndGames.sportBilliard',
        'Sport billiard',
    ),
    'pack:sports-and-games/chess-rook': t(
        'elements.pack.names.sportsAndGames.chessRook',
        'Chess rook',
    ),
    'pack:sports-and-games/kayak': t(
        'elements.pack.names.sportsAndGames.kayak',
        'Kayak',
    ),
    'pack:sports-and-games/basketball-stand': t(
        'elements.pack.names.sportsAndGames.basketballStand',
        'Basketball stand',
    ),
    'pack:sports-and-games/archery-arrow': t(
        'elements.pack.names.sportsAndGames.archeryArrow',
        'Archery arrow',
    ),
    'pack:sports-and-games/archers-bow': t(
        'elements.pack.names.sportsAndGames.archersBow',
        'Archers bow',
    ),
    'pack:sports-and-games/axe': t(
        'elements.pack.names.sportsAndGames.axe',
        'Axe',
    ),
    'pack:sports-and-games/arena': t(
        'elements.pack.names.sportsAndGames.arena',
        'Arena',
    ),
    'pack:sports-and-games/ball-american-football': t(
        'elements.pack.names.sportsAndGames.ballAmericanFootball',
        'Ball american football',
    ),
    'pack:sports-and-games/badminton': t(
        'elements.pack.names.sportsAndGames.badminton',
        'Badminton',
    ),
    'pack:sports-and-games/ball-baseball': t(
        'elements.pack.names.sportsAndGames.ballBaseball',
        'Ball baseball',
    ),
    'pack:sports-and-games/baseball-bat': t(
        'elements.pack.names.sportsAndGames.baseballBat',
        'Baseball bat',
    ),
    'pack:sports-and-games/ball-basketball': t(
        'elements.pack.names.sportsAndGames.ballBasketball',
        'Ball basketball',
    ),
    'pack:sports-and-games/ball-bowling': t(
        'elements.pack.names.sportsAndGames.ballBowling',
        'Ball bowling',
    ),
    'pack:sports-and-games/boxing': t(
        'elements.pack.names.sportsAndGames.boxing',
        'Boxing',
    ),
    'pack:sports-and-games/ball-football': t(
        'elements.pack.names.sportsAndGames.ballFootball',
        'Ball football',
    ),
    'pack:sports-and-games/checkerboard': t(
        'elements.pack.names.sportsAndGames.checkerboard',
        'Checkerboard',
    ),
    'pack:sports-and-games/ball-tennis': t(
        'elements.pack.names.sportsAndGames.ballTennis',
        'Ball tennis',
    ),
    'pack:sports-and-games/court': t(
        'elements.pack.names.sportsAndGames.court',
        'Court',
    ),
    'pack:sports-and-games/ball-volleyball': t(
        'elements.pack.names.sportsAndGames.ballVolleyball',
        'Ball volleyball',
    ),
    'pack:sports-and-games/diving-suit': t(
        'elements.pack.names.sportsAndGames.divingSuit',
        'Diving suit',
    ),
    'pack:sports-and-games/barbell': t(
        'elements.pack.names.sportsAndGames.barbell',
        'Barbell',
    ),
    'pack:sports-and-games/gamepad': t(
        'elements.pack.names.sportsAndGames.gamepad',
        'Gamepad',
    ),
    'pack:sports-and-games/bowling': t(
        'elements.pack.names.sportsAndGames.bowling',
        'Bowling',
    ),
    'pack:sports-and-games/ghost': t(
        'elements.pack.names.sportsAndGames.ghost',
        'Ghost',
    ),
    'pack:sports-and-games/chess-bishop': t(
        'elements.pack.names.sportsAndGames.chessBishop',
        'Chess bishop',
    ),
    'pack:sports-and-games/hockey': t(
        'elements.pack.names.sportsAndGames.hockey',
        'Hockey',
    ),
    'pack:sports-and-games/chess-king': t(
        'elements.pack.names.sportsAndGames.chessKing',
        'Chess king',
    ),
    'pack:sports-and-games/handheld': t(
        'elements.pack.names.sportsAndGames.handheld',
        'Handheld',
    ),
    'pack:sports-and-games/chess-knight': t(
        'elements.pack.names.sportsAndGames.chessKnight',
        'Chess knight',
    ),
    'pack:sports-and-games/joystick': t(
        'elements.pack.names.sportsAndGames.joystick',
        'Joystick',
    ),
    'pack:sports-and-games/chess-queen': t(
        'elements.pack.names.sportsAndGames.chessQueen',
        'Chess queen',
    ),
    'pack:sports-and-games/rope-skipping': t(
        'elements.pack.names.sportsAndGames.ropeSkipping',
        'Rope skipping',
    ),
    'pack:sports-and-games/softball': t(
        'elements.pack.names.sportsAndGames.softball',
        'Softball',
    ),
    'pack:sports-and-games/cricket': t(
        'elements.pack.names.sportsAndGames.cricket',
        'Cricket',
    ),
    'pack:sports-and-games/spikedshoes': t(
        'elements.pack.names.sportsAndGames.spikedshoes',
        'Spikedshoes',
    ),
    'pack:sports-and-games/curling': t(
        'elements.pack.names.sportsAndGames.curling',
        'Curling',
    ),
    'pack:clothing-and-personal/high-heeled-shoes': t(
        'elements.pack.names.clothingAndPersonal.highHeeledShoes',
        'High heeled shoes',
    ),
    'pack:clothing-and-personal/long-dress': t(
        'elements.pack.names.clothingAndPersonal.longDress',
        'Long dress',
    ),
    'pack:clothing-and-personal/straw-hat': t(
        'elements.pack.names.clothingAndPersonal.strawHat',
        'Straw hat',
    ),
    'pack:clothing-and-personal/woolen-hat': t(
        'elements.pack.names.clothingAndPersonal.woolenHat',
        'Woolen hat',
    ),
    'pack:clothing-and-personal/women-coat': t(
        'elements.pack.names.clothingAndPersonal.womenCoat',
        'Women coat',
    ),
    'pack:clothing-and-personal/sweater': t(
        'elements.pack.names.clothingAndPersonal.sweater',
        'Sweater',
    ),
    'pack:clothing-and-personal/vest': t(
        'elements.pack.names.clothingAndPersonal.vest',
        'Vest',
    ),
    'pack:clothing-and-personal/swimsuit': t(
        'elements.pack.names.clothingAndPersonal.swimsuit',
        'Swimsuit',
    ),
    'pack:clothing-and-personal/shorts': t(
        'elements.pack.names.clothingAndPersonal.shorts',
        'Shorts',
    ),
    'pack:clothing-and-personal/slippers': t(
        'elements.pack.names.clothingAndPersonal.slippers',
        'Slippers',
    ),
    'pack:clothing-and-personal/handbag': t(
        'elements.pack.names.clothingAndPersonal.handbag',
        'Handbag',
    ),
    'pack:clothing-and-personal/boots': t(
        'elements.pack.names.clothingAndPersonal.boots',
        'Boots',
    ),
    'pack:clothing-and-personal/backpack': t(
        'elements.pack.names.clothingAndPersonal.backpack',
        'Backpack',
    ),
    'pack:clothing-and-personal/afro-pick': t(
        'elements.pack.names.clothingAndPersonal.afroPick',
        'Afro pick',
    ),
    'pack:clothing-and-personal/diaper': t(
        'elements.pack.names.clothingAndPersonal.diaper',
        'Diaper',
    ),
    'pack:clothing-and-personal/graduation-cap': t(
        'elements.pack.names.clothingAndPersonal.graduationCap',
        'Graduation cap',
    ),
    'pack:clothing-and-personal/eyeglass-2': t(
        'elements.pack.names.clothingAndPersonal.eyeglass2',
        'Eyeglass 2',
    ),
    'pack:clothing-and-personal/barber-brush': t(
        'elements.pack.names.clothingAndPersonal.barberBrush',
        'Barber brush',
    ),
    'pack:clothing-and-personal/flip-flops': t(
        'elements.pack.names.clothingAndPersonal.flipFlops',
        'Flip flops',
    ),
    'pack:clothing-and-personal/barber-clippers': t(
        'elements.pack.names.clothingAndPersonal.barberClippers',
        'Barber clippers',
    ),
    'pack:clothing-and-personal/hanger-2': t(
        'elements.pack.names.clothingAndPersonal.hanger2',
        'Hanger 2',
    ),
    'pack:clothing-and-personal/baseball-cap': t(
        'elements.pack.names.clothingAndPersonal.baseballCap',
        'Baseball cap',
    ),
    'pack:clothing-and-personal/jacket': t(
        'elements.pack.names.clothingAndPersonal.jacket',
        'Jacket',
    ),
    'pack:clothing-and-personal/basketball-clothes': t(
        'elements.pack.names.clothingAndPersonal.basketballClothes',
        'Basketball clothes',
    ),
    'pack:clothing-and-personal/moustache': t(
        'elements.pack.names.clothingAndPersonal.moustache',
        'Moustache',
    ),
    'pack:clothing-and-personal/belt': t(
        'elements.pack.names.clothingAndPersonal.belt',
        'Belt',
    ),
    'pack:clothing-and-personal/perfume': t(
        'elements.pack.names.clothingAndPersonal.perfume',
        'Perfume',
    ),
    'pack:clothing-and-personal/shirt-sport': t(
        'elements.pack.names.clothingAndPersonal.shirtSport',
        'Shirt sport',
    ),
    'pack:clothing-and-personal/bow': t(
        'elements.pack.names.clothingAndPersonal.bow',
        'Bow',
    ),
    'pack:clothing-and-personal/shirt': t(
        'elements.pack.names.clothingAndPersonal.shirt',
        'Shirt',
    ),
    'pack:clothing-and-personal/chef-hat-one': t(
        'elements.pack.names.clothingAndPersonal.chefHatOne',
        'Chef hat one',
    ),
    'pack:clothing-and-personal/shoe': t(
        'elements.pack.names.clothingAndPersonal.shoe',
        'Shoe',
    ),
    'pack:clothing-and-personal/children-cap': t(
        'elements.pack.names.clothingAndPersonal.childrenCap',
        'Children cap',
    ),
    'pack:clothing-and-personal/sock': t(
        'elements.pack.names.clothingAndPersonal.sock',
        'Sock',
    ),
    'pack:clothing-and-personal/clothes-briefs': t(
        'elements.pack.names.clothingAndPersonal.clothesBriefs',
        'Clothes briefs',
    ),
    'pack:clothing-and-personal/sunglasses': t(
        'elements.pack.names.clothingAndPersonal.sunglasses',
        'Sunglasses',
    ),
    'pack:clothing-and-personal/clothes-cardigan': t(
        'elements.pack.names.clothingAndPersonal.clothesCardigan',
        'Clothes cardigan',
    ),
    'pack:clothing-and-personal/tie': t(
        'elements.pack.names.clothingAndPersonal.tie',
        'Tie',
    ),
    'pack:clothing-and-personal/clothes-crew-neck': t(
        'elements.pack.names.clothingAndPersonal.clothesCrewNeck',
        'Clothes crew neck',
    ),
    'pack:clothing-and-personal/clothes-diapers': t(
        'elements.pack.names.clothingAndPersonal.clothesDiapers',
        'Clothes diapers',
    ),
    'pack:clothing-and-personal/clothes-gloves': t(
        'elements.pack.names.clothingAndPersonal.clothesGloves',
        'Clothes gloves',
    ),
    'pack:clothing-and-personal/clothes-hoodie': t(
        'elements.pack.names.clothingAndPersonal.clothesHoodie',
        'Clothes hoodie',
    ),
    'pack:clothing-and-personal/clothes-pants': t(
        'elements.pack.names.clothingAndPersonal.clothesPants',
        'Clothes pants',
    ),
    'pack:clothing-and-personal/clothes-pants-short': t(
        'elements.pack.names.clothingAndPersonal.clothesPantsShort',
        'Clothes pants short',
    ),
    'pack:clothing-and-personal/clothes-skates': t(
        'elements.pack.names.clothingAndPersonal.clothesSkates',
        'Clothes skates',
    ),
    'pack:clothing-and-personal/clothes-suit': t(
        'elements.pack.names.clothingAndPersonal.clothesSuit',
        'Clothes suit',
    ),
    'pack:electronics-and-music/remote-control-one': t(
        'elements.pack.names.electronicsAndMusic.remoteControlOne',
        'Remote control one',
    ),
    'pack:electronics-and-music/router': t(
        'elements.pack.names.electronicsAndMusic.router',
        'Router',
    ),
    'pack:electronics-and-music/usb': t(
        'elements.pack.names.electronicsAndMusic.usb',
        'USB',
    ),
    'pack:electronics-and-music/record-player': t(
        'elements.pack.names.electronicsAndMusic.recordPlayer',
        'Record player',
    ),
    'pack:electronics-and-music/radio-one': t(
        'elements.pack.names.electronicsAndMusic.radioOne',
        'Radio one',
    ),
    'pack:electronics-and-music/power-supply': t(
        'elements.pack.names.electronicsAndMusic.powerSupply',
        'Power supply',
    ),
    'pack:electronics-and-music/headset-two': t(
        'elements.pack.names.electronicsAndMusic.headsetTwo',
        'Headset two',
    ),
    'pack:electronics-and-music/webcam': t(
        'elements.pack.names.electronicsAndMusic.webcam',
        'Webcam',
    ),
    'pack:electronics-and-music/vr-glasses': t(
        'elements.pack.names.electronicsAndMusic.vrGlasses',
        'VR glasses',
    ),
    'pack:electronics-and-music/videocamera-one': t(
        'elements.pack.names.electronicsAndMusic.videocameraOne',
        'Videocamera one',
    ),
    'pack:electronics-and-music/robot': t(
        'elements.pack.names.electronicsAndMusic.robot',
        'Robot',
    ),
    'pack:electronics-and-music/computer-one': t(
        'elements.pack.names.electronicsAndMusic.computerOne',
        'Computer one',
    ),
    'pack:electronics-and-music/device-tv-old': t(
        'elements.pack.names.electronicsAndMusic.deviceTvOld',
        'Device TV old',
    ),
    'pack:electronics-and-music/device-mobile': t(
        'elements.pack.names.electronicsAndMusic.deviceMobile',
        'Device mobile',
    ),
    'pack:electronics-and-music/antenna': t(
        'elements.pack.names.electronicsAndMusic.antenna',
        'Antenna',
    ),
    'pack:electronics-and-music/acoustic': t(
        'elements.pack.names.electronicsAndMusic.acoustic',
        'Acoustic',
    ),
    'pack:electronics-and-music/battery': t(
        'elements.pack.names.electronicsAndMusic.battery',
        'Battery',
    ),
    'pack:electronics-and-music/broadcast-radio': t(
        'elements.pack.names.electronicsAndMusic.broadcastRadio',
        'Broadcast radio',
    ),
    'pack:electronics-and-music/battery-charging': t(
        'elements.pack.names.electronicsAndMusic.batteryCharging',
        'Battery charging',
    ),
    'pack:electronics-and-music/cd': t(
        'elements.pack.names.electronicsAndMusic.cd',
        'Cd',
    ),
    'pack:electronics-and-music/device-3d-camera': t(
        'elements.pack.names.electronicsAndMusic.device3dCamera',
        'Device 3d camera',
    ),
    'pack:electronics-and-music/charging-treasure': t(
        'elements.pack.names.electronicsAndMusic.chargingTreasure',
        'Charging treasure',
    ),
    'pack:electronics-and-music/device-audio-tape': t(
        'elements.pack.names.electronicsAndMusic.deviceAudioTape',
        'Device audio tape',
    ),
    'pack:electronics-and-music/device-cctv': t(
        'elements.pack.names.electronicsAndMusic.deviceCctv',
        'Device cctv',
    ),
    'pack:electronics-and-music/cpu': t(
        'elements.pack.names.electronicsAndMusic.cpu',
        'CPU',
    ),
    'pack:electronics-and-music/device-computer-camera': t(
        'elements.pack.names.electronicsAndMusic.deviceComputerCamera',
        'Device computer camera',
    ),
    'pack:electronics-and-music/data-server': t(
        'elements.pack.names.electronicsAndMusic.dataServer',
        'Data server',
    ),
    'pack:electronics-and-music/device-desktop': t(
        'elements.pack.names.electronicsAndMusic.deviceDesktop',
        'Device desktop',
    ),
    'pack:electronics-and-music/digital-watches': t(
        'elements.pack.names.electronicsAndMusic.digitalWatches',
        'Digital watches',
    ),
    'pack:electronics-and-music/device-floppy': t(
        'elements.pack.names.electronicsAndMusic.deviceFloppy',
        'Device floppy',
    ),
    'pack:electronics-and-music/disk-one': t(
        'elements.pack.names.electronicsAndMusic.diskOne',
        'Disk one',
    ),
    'pack:electronics-and-music/device-landline-phone': t(
        'elements.pack.names.electronicsAndMusic.deviceLandlinePhone',
        'Device landline phone',
    ),
    'pack:electronics-and-music/dvi': t(
        'elements.pack.names.electronicsAndMusic.dvi',
        'Dvi',
    ),
    'pack:electronics-and-music/device-laptop': t(
        'elements.pack.names.electronicsAndMusic.deviceLaptop',
        'Device laptop',
    ),
    'pack:electronics-and-music/hard-disk': t(
        'elements.pack.names.electronicsAndMusic.hardDisk',
        'Hard disk',
    ),
    'pack:electronics-and-music/hdmi-cable': t(
        'elements.pack.names.electronicsAndMusic.hdmiCable',
        'HDMI cable',
    ),
    'pack:electronics-and-music/device-projector': t(
        'elements.pack.names.electronicsAndMusic.deviceProjector',
        'Device projector',
    ),
    'pack:electronics-and-music/hdmi-connector': t(
        'elements.pack.names.electronicsAndMusic.hdmiConnector',
        'HDMI connector',
    ),
    'pack:electronics-and-music/device-sd-card': t(
        'elements.pack.names.electronicsAndMusic.deviceSdCard',
        'Device SD card',
    ),
    'pack:electronics-and-music/device-sim': t(
        'elements.pack.names.electronicsAndMusic.deviceSim',
        'Device sim',
    ),
    'pack:electronics-and-music/intercom': t(
        'elements.pack.names.electronicsAndMusic.intercom',
        'Intercom',
    ),
    'pack:electronics-and-music/device-speaker': t(
        'elements.pack.names.electronicsAndMusic.deviceSpeaker',
        'Device speaker',
    ),
    'pack:electronics-and-music/keyboard-one': t(
        'elements.pack.names.electronicsAndMusic.keyboardOne',
        'Keyboard one',
    ),
    'pack:electronics-and-music/memory-card': t(
        'elements.pack.names.electronicsAndMusic.memoryCard',
        'Memory card',
    ),
    'pack:electronics-and-music/device-tv': t(
        'elements.pack.names.electronicsAndMusic.deviceTv',
        'Device TV',
    ),
    'pack:electronics-and-music/micro-sd': t(
        'elements.pack.names.electronicsAndMusic.microSd',
        'Micro SD',
    ),
    'pack:electronics-and-music/device-usb': t(
        'elements.pack.names.electronicsAndMusic.deviceUsb',
        'Device USB',
    ),
    'pack:electronics-and-music/monitor-one': t(
        'elements.pack.names.electronicsAndMusic.monitorOne',
        'Monitor one',
    ),
    'pack:electronics-and-music/device-watch': t(
        'elements.pack.names.electronicsAndMusic.deviceWatch',
        'Device watch',
    ),
    'pack:electronics-and-music/network-drive': t(
        'elements.pack.names.electronicsAndMusic.networkDrive',
        'Network drive',
    ),
    'pack:electronics-and-music/device-workstation': t(
        'elements.pack.names.electronicsAndMusic.deviceWorkstation',
        'Device workstation',
    ),
    'pack:electronics-and-music/phonograph': t(
        'elements.pack.names.electronicsAndMusic.phonograph',
        'Phonograph',
    ),
    'pack:electronics-and-music/devices-2': t(
        'elements.pack.names.electronicsAndMusic.devices2',
        'Devices 2',
    ),
    'pack:film-and-whiteboard/director-monitor': t(
        'elements.pack.names.filmAndWhiteboard.directorMonitor',
        'Director monitor',
    ),
    'pack:film-and-whiteboard/camera-on-tripod': t(
        'elements.pack.names.filmAndWhiteboard.cameraOnTripod',
        'Camera on tripod',
    ),
    'pack:film-and-whiteboard/camera-dolly': t(
        'elements.pack.names.filmAndWhiteboard.cameraDolly',
        'Camera dolly',
    ),
    'pack:film-and-whiteboard/camera-jib': t(
        'elements.pack.names.filmAndWhiteboard.cameraJib',
        'Camera jib',
    ),
    'pack:film-and-whiteboard/boom-mic': t(
        'elements.pack.names.filmAndWhiteboard.boomMic',
        'Boom mic',
    ),
    'pack:film-and-whiteboard/softbox-on-stand': t(
        'elements.pack.names.filmAndWhiteboard.softboxOnStand',
        'Softbox on stand',
    ),
    'pack:film-and-whiteboard/ring-light-on-stand': t(
        'elements.pack.names.filmAndWhiteboard.ringLightOnStand',
        'Ring light on stand',
    ),
    'pack:film-and-whiteboard/light-reflector': t(
        'elements.pack.names.filmAndWhiteboard.lightReflector',
        'Light reflector',
    ),
    'pack:film-and-whiteboard/c-stand': t(
        'elements.pack.names.filmAndWhiteboard.cStand',
        'C stand',
    ),
    'pack:film-and-whiteboard/sound-mixer-bag': t(
        'elements.pack.names.filmAndWhiteboard.soundMixerBag',
        'Sound mixer bag',
    ),
    'pack:film-and-whiteboard/film-reel': t(
        'elements.pack.names.filmAndWhiteboard.filmReel',
        'Film reel',
    ),
    'pack:film-and-whiteboard/projector-screen-on-tripod': t(
        'elements.pack.names.filmAndWhiteboard.projectorScreenOnTripod',
        'Projector screen on tripod',
    ),
    'pack:film-and-whiteboard/storyboard-panel-grid': t(
        'elements.pack.names.filmAndWhiteboard.storyboardPanelGrid',
        'Storyboard panel grid',
    ),
    'pack:film-and-whiteboard/dialogue-balloon': t(
        'elements.pack.names.filmAndWhiteboard.dialogueBalloon',
        'Dialogue balloon',
    ),
    'pack:film-and-whiteboard/thought-balloon': t(
        'elements.pack.names.filmAndWhiteboard.thoughtBalloon',
        'Thought balloon',
    ),
    'pack:film-and-whiteboard/shout-balloon': t(
        'elements.pack.names.filmAndWhiteboard.shoutBalloon',
        'Shout balloon',
    ),
    'pack:film-and-whiteboard/handwritten-motion-lines': t(
        'elements.pack.names.filmAndWhiteboard.handwrittenMotionLines',
        'Handwritten motion lines',
    ),
    'pack:film-and-whiteboard/picture-frame-landscape': t(
        'elements.pack.names.filmAndWhiteboard.pictureFrameLandscape',
        'Picture frame landscape',
    ),
    'pack:film-and-whiteboard/clipboard-shot-list': t(
        'elements.pack.names.filmAndWhiteboard.clipboardShotList',
        'Clipboard shot list',
    ),
    'pack:film-and-whiteboard/film-strip': t(
        'elements.pack.names.filmAndWhiteboard.filmStrip',
        'Film strip',
    ),
    'pack:film-and-whiteboard/movie-board': t(
        'elements.pack.names.filmAndWhiteboard.movieBoard',
        'Movie board',
    ),
    'pack:film-and-whiteboard/video': t(
        'elements.pack.names.filmAndWhiteboard.video',
        'Video',
    ),
    'pack:film-and-whiteboard/viewfinder': t(
        'elements.pack.names.filmAndWhiteboard.viewfinder',
        'Viewfinder',
    ),
    'pack:film-and-whiteboard/headphones': t(
        'elements.pack.names.filmAndWhiteboard.headphones',
        'Headphones',
    ),
    'pack:film-and-whiteboard/theater': t(
        'elements.pack.names.filmAndWhiteboard.theater',
        'Theater',
    ),
    'pack:film-and-whiteboard/masks-theater': t(
        'elements.pack.names.filmAndWhiteboard.masksTheater',
        'Masks theater',
    ),
    'pack:film-and-whiteboard/aperture': t(
        'elements.pack.names.filmAndWhiteboard.aperture',
        'Aperture',
    ),
    'pack:film-and-whiteboard/arrow-big-left': t(
        'elements.pack.names.filmAndWhiteboard.arrowBigLeft',
        'Arrow big left',
    ),
    'pack:film-and-whiteboard/arrow-big-right': t(
        'elements.pack.names.filmAndWhiteboard.arrowBigRight',
        'Arrow big right',
    ),
    'pack:film-and-whiteboard/arrow-big-up': t(
        'elements.pack.names.filmAndWhiteboard.arrowBigUp',
        'Arrow big up',
    ),
    'pack:film-and-whiteboard/arrow-big-down': t(
        'elements.pack.names.filmAndWhiteboard.arrowBigDown',
        'Arrow big down',
    ),
    'pack:film-and-whiteboard/arrow-loop-left': t(
        'elements.pack.names.filmAndWhiteboard.arrowLoopLeft',
        'Arrow loop left',
    ),
    'pack:film-and-whiteboard/arrow-loop-right': t(
        'elements.pack.names.filmAndWhiteboard.arrowLoopRight',
        'Arrow loop right',
    ),
    'pack:film-and-whiteboard/arrow-up-right': t(
        'elements.pack.names.filmAndWhiteboard.arrowUpRight',
        'Arrow up right',
    ),
    'pack:film-and-whiteboard/mood-happy': t(
        'elements.pack.names.filmAndWhiteboard.moodHappy',
        'Mood happy',
    ),
    'pack:film-and-whiteboard/mood-sad': t(
        'elements.pack.names.filmAndWhiteboard.moodSad',
        'Mood sad',
    ),
    'pack:film-and-whiteboard/mood-angry': t(
        'elements.pack.names.filmAndWhiteboard.moodAngry',
        'Mood angry',
    ),
    'pack:film-and-whiteboard/camera-five': t(
        'elements.pack.names.filmAndWhiteboard.cameraFive',
        'Camera five',
    ),
    'pack:film-and-whiteboard/artboard': t(
        'elements.pack.names.filmAndWhiteboard.artboard',
        'Artboard',
    ),
    'pack:film-and-whiteboard/camera-four': t(
        'elements.pack.names.filmAndWhiteboard.cameraFour',
        'Camera four',
    ),
    'pack:film-and-whiteboard/aspect-ratio': t(
        'elements.pack.names.filmAndWhiteboard.aspectRatio',
        'Aspect ratio',
    ),
    'pack:film-and-whiteboard/camera-three': t(
        'elements.pack.names.filmAndWhiteboard.cameraThree',
        'Camera three',
    ),
    'pack:props-and-everyday/shopping-tote': t(
        'elements.pack.names.propsAndEveryday.shoppingTote',
        'Shopping tote',
    ),
    'pack:props-and-everyday/grocery-crate': t(
        'elements.pack.names.propsAndEveryday.groceryCrate',
        'Grocery crate',
    ),
    'pack:props-and-everyday/shipping-pallet': t(
        'elements.pack.names.propsAndEveryday.shippingPallet',
        'Shipping pallet',
    ),
    'pack:props-and-everyday/empty-picture-hook': t(
        'elements.pack.names.propsAndEveryday.emptyPictureHook',
        'Empty picture hook',
    ),
    'pack:props-and-everyday/folding-umbrella': t(
        'elements.pack.names.propsAndEveryday.foldingUmbrella',
        'Folding umbrella',
    ),
    'pack:props-and-everyday/wooden-crate': t(
        'elements.pack.names.propsAndEveryday.woodenCrate',
        'Wooden crate',
    ),
    'pack:props-and-everyday/stacked-tires': t(
        'elements.pack.names.propsAndEveryday.stackedTires',
        'Stacked tires',
    ),
    'pack:props-and-everyday/plastic-storage-bin': t(
        'elements.pack.names.propsAndEveryday.plasticStorageBin',
        'Plastic storage bin',
    ),
    'pack:props-and-everyday/travel-suitcase': t(
        'elements.pack.names.propsAndEveryday.travelSuitcase',
        'Travel suitcase',
    ),
    'pack:props-and-everyday/shopping-cart': t(
        'elements.pack.names.propsAndEveryday.shoppingCart',
        'Shopping cart',
    ),
    'pack:props-and-everyday/shopping-bag': t(
        'elements.pack.names.propsAndEveryday.shoppingBag',
        'Shopping bag',
    ),
    'pack:props-and-everyday/mailbox': t(
        'elements.pack.names.propsAndEveryday.mailbox',
        'Mailbox',
    ),
    'pack:props-and-everyday/wallet': t(
        'elements.pack.names.propsAndEveryday.wallet',
        'Wallet',
    ),
    'pack:props-and-everyday/gift': t(
        'elements.pack.names.propsAndEveryday.gift',
        'Gift',
    ),
    'pack:props-and-everyday/package': t(
        'elements.pack.names.propsAndEveryday.package',
        'Package',
    ),
    'pack:props-and-everyday/key': t(
        'elements.pack.names.propsAndEveryday.key',
        'Key',
    ),
    'pack:props-and-everyday/lighter': t(
        'elements.pack.names.propsAndEveryday.lighter',
        'Lighter',
    ),
    'pack:props-and-everyday/matchstick': t(
        'elements.pack.names.propsAndEveryday.matchstick',
        'Matchstick',
    ),
    'pack:props-and-everyday/treasure-chest': t(
        'elements.pack.names.propsAndEveryday.treasureChest',
        'Treasure chest',
    ),
    'pack:props-and-everyday/umbrella-closed': t(
        'elements.pack.names.propsAndEveryday.umbrellaClosed',
        'Umbrella closed',
    ),
    'pack:props-and-everyday/alarm-clock': t(
        'elements.pack.names.propsAndEveryday.alarmClock',
        'Alarm clock',
    ),
    'pack:props-and-everyday/umbrella-one': t(
        'elements.pack.names.propsAndEveryday.umbrellaOne',
        'Umbrella one',
    ),
    'pack:props-and-everyday/luggage': t(
        'elements.pack.names.propsAndEveryday.luggage',
        'Luggage',
    ),
    'pack:props-and-everyday/alarm': t(
        'elements.pack.names.propsAndEveryday.alarm',
        'Alarm',
    ),
    'pack:props-and-everyday/basket': t(
        'elements.pack.names.propsAndEveryday.basket',
        'Basket',
    ),
    'pack:props-and-everyday/bell': t(
        'elements.pack.names.propsAndEveryday.bell',
        'Bell',
    ),
    'pack:props-and-everyday/bell-school': t(
        'elements.pack.names.propsAndEveryday.bellSchool',
        'Bell school',
    ),
    'pack:props-and-everyday/diamond': t(
        'elements.pack.names.propsAndEveryday.diamond',
        'Diamond',
    ),
    'pack:props-and-everyday/box': t(
        'elements.pack.names.propsAndEveryday.box',
        'Box',
    ),
    'pack:props-and-everyday/express-delivery': t(
        'elements.pack.names.propsAndEveryday.expressDelivery',
        'Express delivery',
    ),
    'pack:props-and-everyday/cash': t(
        'elements.pack.names.propsAndEveryday.cash',
        'Cash',
    ),
    'pack:props-and-everyday/id-card-h': t(
        'elements.pack.names.propsAndEveryday.idCardH',
        'Horizontal ID card',
    ),
    'pack:props-and-everyday/cash-banknote': t(
        'elements.pack.names.propsAndEveryday.cashBanknote',
        'Cash banknote',
    ),
    'pack:props-and-everyday/keyhole': t(
        'elements.pack.names.propsAndEveryday.keyhole',
        'Keyhole',
    ),
    'pack:props-and-everyday/cash-register': t(
        'elements.pack.names.propsAndEveryday.cashRegister',
        'Cash register',
    ),
    'pack:props-and-everyday/clothes-rack': t(
        'elements.pack.names.propsAndEveryday.clothesRack',
        'Clothes rack',
    ),
    'pack:props-and-everyday/coffin': t(
        'elements.pack.names.propsAndEveryday.coffin',
        'Coffin',
    ),
    'pack:props-and-everyday/pacifier': t(
        'elements.pack.names.propsAndEveryday.pacifier',
        'Pacifier',
    ),
    'pack:props-and-everyday/coin': t(
        'elements.pack.names.propsAndEveryday.coin',
        'Coin',
    ),
    'pack:props-and-everyday/party-balloon': t(
        'elements.pack.names.propsAndEveryday.partyBalloon',
        'Party balloon',
    ),
    'pack:props-and-everyday/coins': t(
        'elements.pack.names.propsAndEveryday.coins',
        'Coins',
    ),
    'pack:props-and-everyday/pennant': t(
        'elements.pack.names.propsAndEveryday.pennant',
        'Pennant',
    ),
    'pack:props-and-everyday/baby-powder': t(
        'elements.pack.names.propsAndEveryday.babyPowder',
        'Baby powder',
    ),
    'pack:props-and-everyday/container': t(
        'elements.pack.names.propsAndEveryday.container',
        'Container',
    ),
    'pack:props-and-everyday/rattle-one': t(
        'elements.pack.names.propsAndEveryday.rattleOne',
        'Rattle one',
    ),
    'pack:props-and-everyday/credit-card': t(
        'elements.pack.names.propsAndEveryday.creditCard',
        'Credit card',
    ),
    'pack:props-and-everyday/retro-bag': t(
        'elements.pack.names.propsAndEveryday.retroBag',
        'Retro bag',
    ),
    'pack:props-and-everyday/crown': t(
        'elements.pack.names.propsAndEveryday.crown',
        'Crown',
    ),
    'pack:props-and-everyday/sippy-cup': t(
        'elements.pack.names.propsAndEveryday.sippyCup',
        'Sippy cup',
    ),
    'pack:props-and-everyday/stroller': t(
        'elements.pack.names.propsAndEveryday.stroller',
        'Stroller',
    ),
    'pack:props-and-everyday/dice-5': t(
        'elements.pack.names.propsAndEveryday.dice5',
        'Dice 5',
    ),
    'pack:props-and-everyday/strongbox': t(
        'elements.pack.names.propsAndEveryday.strongbox',
        'Strongbox',
    ),
    'pack:safety-and-signage/alert-triangle': t(
        'elements.pack.names.safetyAndSignage.alertTriangle',
        'Alert triangle',
    ),
    'pack:safety-and-signage/medical-cross': t(
        'elements.pack.names.safetyAndSignage.medicalCross',
        'Medical cross',
    ),
    'pack:safety-and-signage/shield-checkered': t(
        'elements.pack.names.safetyAndSignage.shieldCheckered',
        'Shield checkered',
    ),
    'pack:safety-and-signage/alert-circle': t(
        'elements.pack.names.safetyAndSignage.alertCircle',
        'Alert circle',
    ),
    'pack:safety-and-signage/caution': t(
        'elements.pack.names.safetyAndSignage.caution',
        'Caution',
    ),
    'pack:safety-and-signage/alert-hexagon': t(
        'elements.pack.names.safetyAndSignage.alertHexagon',
        'Alert hexagon',
    ),
    'pack:safety-and-signage/forbid': t(
        'elements.pack.names.safetyAndSignage.forbid',
        'Forbid',
    ),
    'pack:safety-and-signage/alert-octagon': t(
        'elements.pack.names.safetyAndSignage.alertOctagon',
        'Alert octagon',
    ),
    'pack:safety-and-signage/harm': t(
        'elements.pack.names.safetyAndSignage.harm',
        'Harm',
    ),
    'pack:safety-and-signage/ban': t(
        'elements.pack.names.safetyAndSignage.ban',
        'Ban',
    ),
    'pack:safety-and-signage/direction-sign': t(
        'elements.pack.names.safetyAndSignage.directionSign',
        'Direction sign',
    ),
    'pack:safety-and-signage/protection': t(
        'elements.pack.names.safetyAndSignage.protection',
        'Protection',
    ),
    'pack:safety-and-signage/report': t(
        'elements.pack.names.safetyAndSignage.report',
        'Report',
    ),
    'pack:safety-and-signage/shield-add': t(
        'elements.pack.names.safetyAndSignage.shieldAdd',
        'Shield add',
    ),
    'pack:safety-and-signage/lock-key': t(
        'elements.pack.names.safetyAndSignage.lockKey',
        'Lock key',
    ),
    'pack:safety-and-signage/stack-light': t(
        'elements.pack.names.safetyAndSignage.stackLight',
        'Stack light',
    ),
    'pack:safety-and-signage/lock-open': t(
        'elements.pack.names.safetyAndSignage.lockOpen',
        'Lock open',
    ),
    'pack:safety-and-signage/lock': t(
        'elements.pack.names.safetyAndSignage.lock',
        'Lock',
    ),
    'pack:safety-and-signage/navigation': t(
        'elements.pack.names.safetyAndSignage.navigation',
        'Navigation',
    ),
    'pack:safety-and-signage/sos': t(
        'elements.pack.names.safetyAndSignage.sos',
        'SOS',
    ),
    'pack:safety-and-signage/target-arrow': t(
        'elements.pack.names.safetyAndSignage.targetArrow',
        'Target arrow',
    ),
    'pack:safety-and-signage/protect': t(
        'elements.pack.names.safetyAndSignage.protect',
        'Protect',
    ),
    'pack:safety-and-signage/flag': t(
        'elements.pack.names.safetyAndSignage.flag',
        'Flag',
    ),
    'pack:safety-and-signage/public-toilet': t(
        'elements.pack.names.safetyAndSignage.publicToilet',
        'Public toilet',
    ),
    'pack:baby-and-kids/building-block-tower': t(
        'elements.pack.names.babyAndKids.buildingBlockTower',
        'Building block tower',
    ),
    'pack:baby-and-kids/teddy-bear': t(
        'elements.pack.names.babyAndKids.teddyBear',
        'Teddy bear',
    ),
    'pack:baby-and-kids/pull-along-duck': t(
        'elements.pack.names.babyAndKids.pullAlongDuck',
        'Pull along duck',
    ),
    'pack:baby-and-kids/pinwheel-toy': t(
        'elements.pack.names.babyAndKids.pinwheelToy',
        'Pinwheel toy',
    ),
    'pack:baby-and-kids/balloon': t(
        'elements.pack.names.babyAndKids.balloon',
        'Balloon',
    ),
    'pack:baby-and-kids/baby-bottle': t(
        'elements.pack.names.babyAndKids.babyBottle',
        'Baby bottle',
    ),
    'pack:baby-and-kids/baby-car-seat': t(
        'elements.pack.names.babyAndKids.babyCarSeat',
        'Baby car seat',
    ),
    'pack:baby-and-kids/horse-toy': t(
        'elements.pack.names.babyAndKids.horseToy',
        'Horse toy',
    ),
    'pack:baby-and-kids/baby-meal': t(
        'elements.pack.names.babyAndKids.babyMeal',
        'Baby meal',
    ),
    'pack:baby-and-kids/puzzle-2': t(
        'elements.pack.names.babyAndKids.puzzle2',
        'Puzzle 2',
    ),
    'pack:baby-and-kids/baby-mobile': t(
        'elements.pack.names.babyAndKids.babyMobile',
        'Baby mobile',
    ),
    'pack:baby-and-kids/baby-pants': t(
        'elements.pack.names.babyAndKids.babyPants',
        'Baby pants',
    ),
    'pack:baby-and-kids/baby-sling': t(
        'elements.pack.names.babyAndKids.babySling',
        'Baby sling',
    ),
    'pack:baby-and-kids/bib': t('elements.pack.names.babyAndKids.bib', 'Bib'),
    'pack:baby-and-kids/booster-car-seat': t(
        'elements.pack.names.babyAndKids.boosterCarSeat',
        'Booster car seat',
    ),
    'pack:baby-and-kids/boy-stroller': t(
        'elements.pack.names.babyAndKids.boyStroller',
        'Boy stroller',
    ),
    'pack:baby-and-kids/breast-pump': t(
        'elements.pack.names.babyAndKids.breastPump',
        'Breast pump',
    ),
    'pack:baby-and-kids/children-pyramid': t(
        'elements.pack.names.babyAndKids.childrenPyramid',
        'Children pyramid',
    ),
    'pack:baby-and-kids/crib': t(
        'elements.pack.names.babyAndKids.crib',
        'Crib',
    ),
    'pack:baby-and-kids/onesies': t(
        'elements.pack.names.babyAndKids.onesies',
        'Onesies',
    ),
    'pack:baby-and-kids/paper-ship': t(
        'elements.pack.names.babyAndKids.paperShip',
        'Paper ship',
    ),
    'pack:baby-and-kids/parenting-book': t(
        'elements.pack.names.babyAndKids.parentingBook',
        'Parenting book',
    ),
    'pack:baby-and-kids/preschool': t(
        'elements.pack.names.babyAndKids.preschool',
        'Preschool',
    ),
})
