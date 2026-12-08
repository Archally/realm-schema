# Willow Cottage

> Generated from a Realm model: 268 entities, 1119 relations, 5 planes, model revision 1.0.0, Realm schema v2.4.4 (declared).

**Willow Cottage, Brackwater Lane, Nether Hollowby, South West England, England**

Fictional smallholding of about 1927 m² on a south-facing hillside. A two-storey rubble-stone cottage of 1868 with a later rear lean-to, a detached stone barn on a lower platform, an orchard and a terraced vegetable garden. Heated by an air-source heat pump; water from the mains, drainage to a septic tank. Used here as the reference example for the Realm schema.

## Where things are

```mermaid
flowchart TD
    LP001["Willow Cottage smallholding<br/>LP001"]
    BLD001["Willow Cottage<br/>BLD001"]
    FLR001["Ground floor<br/>FLR001"]
    RM001["Kitchen<br/>RM001"]
    RM002["Entrance hall<br/>RM002"]
    RM003["Sitting room<br/>RM003"]
    RM004["Dining room<br/>RM004"]
    RM005["Stair hall<br/>RM005"]
    RM006["Study<br/>RM006"]
    RM007["Utility room<br/>RM007"]
    RM008["Cloakroom<br/>RM008"]
    WNG001["Cottage main range<br/>WNG001"]
    FLR002["First floor<br/>FLR002"]
    RM009["Principal bedroom<br/>RM009"]
    RM010["Landing<br/>RM010"]
    RM011["Bedroom two<br/>RM011"]
    RM012["Bathroom<br/>RM012"]
    RM013["Bedroom three<br/>RM013"]
    RM014["Box room<br/>RM014"]
    WNG002["Rear scullery lean-to<br/>WNG002"]
    BLD002["Stone barn<br/>BLD002"]
    WNG003["Stone barn<br/>WNG003"]
    FLR003["Barn floor<br/>FLR003"]
    RM015["Barn bay<br/>RM015"]
    OZ001("Drive<br/>OZ001")
    OZ002("Front garden<br/>OZ002")
    OZ003("South terrace<br/>OZ003")
    OZ004("Orchard<br/>OZ004")
    OZ005("Vegetable garden<br/>OZ005")
    OZ006("Lower meadow<br/>OZ006")
    OZ007("Barn forecourt<br/>OZ007")
    OZ008("Compost corner<br/>OZ008")
    OZ009("Front path<br/>OZ009")
    OZ010("East path<br/>OZ010")
    BLD001 --> FLR001
    BLD001 --> WNG001
    BLD001 --> WNG002
    BLD002 --> WNG003
    FLR001 --> RM001
    FLR001 --> RM002
    FLR001 --> RM003
    FLR001 --> RM004
    FLR001 --> RM005
    FLR001 --> RM006
    FLR001 --> RM007
    FLR001 --> RM008
    FLR002 --> RM009
    FLR002 --> RM010
    FLR002 --> RM011
    FLR002 --> RM012
    FLR002 --> RM013
    FLR002 --> RM014
    FLR003 --> RM015
    LP001 --> BLD001
    LP001 --> BLD002
    LP001 --> OZ001
    LP001 --> OZ002
    LP001 --> OZ003
    LP001 --> OZ004
    LP001 --> OZ005
    LP001 --> OZ006
    LP001 --> OZ007
    LP001 --> OZ008
    LP001 --> OZ009
    LP001 --> OZ010
    WNG001 --> FLR002
    WNG003 --> FLR003
```

| Id | Level | Type | Name | Area | Within |
|---|---|---|---|---|---|
| LP001 | 0 | parcel | Willow Cottage smallholding | 1927 m2 | - |
| BLD001 | 1 | building | Willow Cottage | 114.6 m2 | Willow Cottage smallholding (LP001) |
| FLR001 | 2 | floor | Ground floor | 114.6 m2 | Willow Cottage (BLD001) |
| RM001 | 3 | room | Kitchen | 18.5 m2 | Ground floor (FLR001) |
| RM002 | 3 | room | Entrance hall | 15 m2 | Ground floor (FLR001) |
| RM003 | 3 | room | Sitting room | 15 m2 | Ground floor (FLR001) |
| RM004 | 3 | room | Dining room | 15.1 m2 | Ground floor (FLR001) |
| RM005 | 3 | room | Stair hall | 12.2 m2 | Ground floor (FLR001) |
| RM006 | 3 | room | Study | 12.2 m2 | Ground floor (FLR001) |
| RM007 | 3 | room | Utility room | 14.7 m2 | Ground floor (FLR001) |
| RM008 | 3 | room | Cloakroom | 11.9 m2 | Ground floor (FLR001) |
| WNG001 | 2 | wing | Cottage main range | - | Willow Cottage (BLD001) |
| FLR002 | 3 | floor | First floor | 88 m2 | Cottage main range (WNG001) |
| RM009 | 4 | room | Principal bedroom | 18.5 m2 | First floor (FLR002) |
| RM010 | 4 | room | Landing | 15 m2 | First floor (FLR002) |
| RM011 | 4 | room | Bedroom two | 15 m2 | First floor (FLR002) |
| RM012 | 4 | room | Bathroom | 15.1 m2 | First floor (FLR002) |
| RM013 | 4 | room | Bedroom three | 12.2 m2 | First floor (FLR002) |
| RM014 | 4 | room | Box room | 12.2 m2 | First floor (FLR002) |
| WNG002 | 2 | wing | Rear scullery lean-to | - | Willow Cottage (BLD001) |
| BLD002 | 1 | building | Stone barn | 42 m2 | Willow Cottage smallholding (LP001) |
| WNG003 | 2 | wing | Stone barn | - | Stone barn (BLD002) |
| FLR003 | 3 | floor | Barn floor | 42 m2 | Stone barn (WNG003) |
| RM015 | 4 | room | Barn bay | 42 m2 | Barn floor (FLR003) |
| OZ001 | 1 | outdoor_zone | Drive | 62.6 m2 | Willow Cottage smallholding (LP001) |
| OZ002 | 1 | outdoor_zone | Front garden | 210 m2 | Willow Cottage smallholding (LP001) |
| OZ003 | 1 | outdoor_zone | South terrace | 44 m2 | Willow Cottage smallholding (LP001) |
| OZ004 | 1 | outdoor_zone | Orchard | 230 m2 | Willow Cottage smallholding (LP001) |
| OZ005 | 1 | outdoor_zone | Vegetable garden | 103 m2 | Willow Cottage smallholding (LP001) |
| OZ006 | 1 | outdoor_zone | Lower meadow | 177.5 m2 | Willow Cottage smallholding (LP001) |
| OZ007 | 1 | outdoor_zone | Barn forecourt | 38.3 m2 | Willow Cottage smallholding (LP001) |
| OZ008 | 1 | outdoor_zone | Compost corner | 36 m2 | Willow Cottage smallholding (LP001) |
| OZ009 | 1 | outdoor_zone | Front path | 6.2 m2 | Willow Cottage smallholding (LP001) |
| OZ010 | 1 | outdoor_zone | East path | 7 m2 | Willow Cottage smallholding (LP001) |

## Buildings and rooms

### Willow Cottage (BLD001)

Two-storey stone cottage with a single-storey rear lean-to, set on a levelled terrace cut into the hillside. The terrace is the model's Z datum.

| Property | Value |
|---|---|
| Type | house |
| Built | 1868 |
| Floors | 2 |
| Area | 114.6 m2 |
| Wings | WNG001, WNG002 |

| Room | Name | Type | Floor | Area | Ceiling | Water | Heating |
|---|---|---|---|---|---|---|---|
| RM001 | Kitchen | kitchen | Ground floor (FLR001) | 18.5 m2 | 245 cm | yes | yes |
| RM002 | Entrance hall | hallway | Ground floor (FLR001) | 15 m2 | 245 cm | no | yes |
| RM003 | Sitting room | living-room | Ground floor (FLR001) | 15 m2 | 245 cm | no | yes |
| RM004 | Dining room | dining-room | Ground floor (FLR001) | 15.1 m2 | 245 cm | no | yes |
| RM005 | Stair hall | staircase | Ground floor (FLR001) | 12.2 m2 | 245 cm | no | no |
| RM006 | Study | office | Ground floor (FLR001) | 12.2 m2 | 245 cm | no | yes |
| RM007 | Utility room | utility | Ground floor (FLR001) | 14.7 m2 | 245 cm | yes | yes |
| RM008 | Cloakroom | bathroom | Ground floor (FLR001) | 11.9 m2 | 245 cm | yes | yes |
| RM009 | Principal bedroom | bedroom | First floor (FLR002) | 18.5 m2 | 235 cm | no | yes |
| RM010 | Landing | hallway | First floor (FLR002) | 15 m2 | 235 cm | no | no |
| RM011 | Bedroom two | bedroom | First floor (FLR002) | 15 m2 | 235 cm | no | yes |
| RM012 | Bathroom | bathroom | First floor (FLR002) | 15.1 m2 | 235 cm | yes | yes |
| RM013 | Bedroom three | bedroom | First floor (FLR002) | 12.2 m2 | 235 cm | no | yes |
| RM014 | Box room | storage | First floor (FLR002) | 12.2 m2 | 235 cm | no | no |

### Stone barn (BLD002)

Detached barn east of the cottage, on its own platform 0.5 m lower. Reached from the drive; no internal connection to the house.

| Property | Value |
|---|---|
| Type | garage |
| Built | 1890 |
| Floors | 1 |
| Area | 42 m2 |
| Wings | WNG003 |

| Room | Name | Type | Floor | Area | Ceiling | Water | Heating |
|---|---|---|---|---|---|---|---|
| RM015 | Barn bay | garage-bay | Barn floor (FLR003) | 42 m2 | 280 cm | no | no |

## Grounds

| Zone | Name | Type | Area | Sun | Slope |
|---|---|---|---|---|---|
| OZ001 | Drive | driveway | 62.6 m2 | full-sun | 13.2% S |
| OZ002 | Front garden | lawn | 210 m2 | full-sun | 13.3% S |
| OZ003 | South terrace | terrace | 44 m2 | full-sun | 12.8% S |
| OZ004 | Orchard | orchard | 230 m2 | full-sun | 9.3% SE |
| OZ005 | Vegetable garden | vegetable-garden | 103 m2 | full-sun | 12.8% S |
| OZ006 | Lower meadow | meadow | 177.5 m2 | partial-sun | 12.3% S |
| OZ007 | Barn forecourt | gravel-area | 38.3 m2 | partial-sun | 15.6% S |
| OZ008 | Compost corner | compost-area | 36 m2 | partial-shade | 12.8% S |
| OZ009 | Front path | path | 6.2 m2 | full-sun | 13.2% S |
| OZ010 | East path | path | 7 m2 | partial-sun | 12.3% S |

### Boundary

| Segment | Name | Type | Length | Borders |
|---|---|---|---|---|
| BS001 | Roadside hedge | hedge-mixed | 34.09 m | - |
| BS002 | North-east post and rail | fence-wood | 22.5 m | Hollybank paddock (north-east) (NP005) |
| BS003 | East stone wall | wall-stone | 25.71 m | The Old Forge (east) (NP002) |
| BS004 | South treeline | natural-treeline | 28.64 m | Mill Farm meadow (south) (NP003) |
| BS005 | West retaining wall | wall-stone | 56.16 m | Brackwater coppice (west) (NP004) |

### Neighbouring property

| Property | Name | Type | Notes |
|---|---|---|---|
| NP001 | Hollybank (north-east) | residential-single | Stone farmhouse uphill to the north-east. Its south roof slope carries panels that face the cottage across the paddock. |
| NP002 | The Old Forge (east) | residential-single | Single-storey conversion of the village forge, occupied at weekends. |
| NP003 | Mill Farm meadow (south) | agricultural | Grazing meadow across the stream, in the same ownership as Mill Farm. No buildings within sight of the cottage. |
| NP004 | Brackwater coppice (west) | forest | Hazel coppice on the west bank, cut on a seven-year rotation. Its edge trees overhang the drive. |
| NP005 | Hollybank paddock (north-east) | agricultural | Hollybank's grazing paddock between the lane, the track and the post-and-rail fence. The farmhouse looks across it to the cottage. |

## Systems and utilities

```mermaid
flowchart LR
    SYS001["Air-source heat pump<br/>SYS001"]
    CMP001("Heat pump outdoor unit<br/>CMP001")
    CMP002("Hot water cylinder<br/>CMP002")
    CMP004("Ground-floor heating manifold<br/>CMP004")
    CMP005("Bathroom radiator<br/>CMP005")
    CMP019("Heat pump condensate soakaway<br/>CMP019")
    CMP020("Outdoor temperature sensor<br/>CMP020")
    CMP059("Underfloor loop 1 - kitchen and dining<br/>CMP059")
    CMP060("Underfloor loop 2 - hall and sitting room<br/>CMP060")
    CMP061("Underfloor loop 3 - study<br/>CMP061")
    CMP062("Underfloor loop 4 - utility and cloakroom<br/>CMP062")
    CMP063("Principal bedroom radiator<br/>CMP063")
    CMP064("Bedroom two radiator<br/>CMP064")
    CMP065("Bedroom three radiator<br/>CMP065")
    UC001(["Mains electricity<br/>UC001"])
    SYS002["Domestic hot water<br/>SYS002"]
    CMP006("Bathroom basin mixer<br/>CMP006")
    CMP007("Kitchen sink mixer<br/>CMP007")
    CMP027("Outside tap, west wall<br/>CMP027")
    UC002(["Mains water<br/>UC002"])
    SYS003["Electrical distribution<br/>SYS003"]
    CMP003("Consumer unit<br/>CMP003")
    CMP008("Heat pump RCBO<br/>CMP008")
    CMP009("Heat pump final circuit<br/>CMP009")
    CMP010("Barn submain RCBO<br/>CMP010")
    CMP011("Barn submain circuit<br/>CMP011")
    CMP012("Barn distribution board<br/>CMP012")
    CMP013("Barn socket RCBO<br/>CMP013")
    CMP014("Barn socket final circuit<br/>CMP014")
    CMP015("Barn workbench socket<br/>CMP015")
    CMP016("Heat pump isolator<br/>CMP016")
    CMP017("Cottage submain burial transition<br/>CMP017")
    CMP018("Barn submain burial transition<br/>CMP018")
    CMP021("Garden RCBO<br/>CMP021")
    CMP022("Garden final circuit<br/>CMP022")
    CMP023("Terrace outdoor socket<br/>CMP023")
    CMP024("East path bollard, north<br/>CMP024")
    CMP025("East path bollard, south<br/>CMP025")
    CMP026("Barn outside socket<br/>CMP026")
    CMP029("Kitchen and utility RCBO<br/>CMP029")
    CMP030("Kitchen and utility sockets circuit<br/>CMP030")
    CMP031("Ground-floor sockets RCBO<br/>CMP031")
    CMP032("Ground-floor sockets circuit<br/>CMP032")
    CMP033("First-floor sockets RCBO<br/>CMP033")
    CMP034("First-floor sockets circuit<br/>CMP034")
    CMP035("House lighting and shaver RCBO<br/>CMP035")
    CMP036("House lighting and shaver circuit<br/>CMP036")
    CMP037("Kitchen worktop socket<br/>CMP037")
    CMP038("Kitchen appliance socket<br/>CMP038")
    CMP039("Utility room appliance socket<br/>CMP039")
    CMP040("Entrance hall socket<br/>CMP040")
    CMP041("Sitting room west wall socket<br/>CMP041")
    CMP042("Sitting room south wall socket<br/>CMP042")
    CMP043("Dining room east wall socket<br/>CMP043")
    CMP044("Stair hall understair socket<br/>CMP044")
    CMP045("Study desk socket<br/>CMP045")
    CMP046("Study network cabinet socket<br/>CMP046")
    CMP047("Cloakroom boot-storage socket<br/>CMP047")
    CMP048("Principal bedroom north socket<br/>CMP048")
    CMP049("Principal bedroom south socket<br/>CMP049")
    CMP050("Landing socket<br/>CMP050")
    CMP051("Bedroom two socket<br/>CMP051")
    CMP052("Bedroom three socket<br/>CMP052")
    CMP053("Box room socket<br/>CMP053")
    CMP054("Bathroom shaver socket<br/>CMP054")
    SYS004["Rainwater harvesting<br/>SYS004"]
    SYS005["Garden irrigation<br/>SYS005"]
    CMP028("Orchard standpipe<br/>CMP028")
    SYS006["Septic tank<br/>SYS006"]
    SYS007["Drive security<br/>SYS007"]
    SYS008["Sitting room wood-burning stove<br/>SYS008"]
    CMP055("Sitting room wood-burning stove<br/>CMP055")
    CMP056("Insulated chimney flue liner<br/>CMP056")
    CMP057("East gable chimney stack<br/>CMP057")
    CMP058("Chimney sweeping soot door<br/>CMP058")
    SYS001 -->|"contains"| CMP001
    SYS001 -->|"contains"| CMP002
    SYS001 -->|"contains"| CMP004
    SYS001 -->|"contains"| CMP005
    SYS001 -->|"contains"| CMP019
    SYS001 -->|"contains"| CMP020
    SYS001 -->|"contains"| CMP059
    SYS001 -->|"contains"| CMP060
    SYS001 -->|"contains"| CMP061
    SYS001 -->|"contains"| CMP062
    SYS001 -->|"contains"| CMP063
    SYS001 -->|"contains"| CMP064
    SYS001 -->|"contains"| CMP065
    UC001 -->|"feeds"| SYS001
    SYS001 -->|"feeds"| SYS002
    SYS002 -->|"contains"| CMP002
    SYS002 -->|"contains"| CMP006
    SYS002 -->|"contains"| CMP007
    SYS002 -->|"contains"| CMP027
    UC002 -->|"feeds"| SYS002
    SYS003 -->|"contains"| CMP003
    SYS003 -->|"contains"| CMP008
    SYS003 -->|"contains"| CMP009
    SYS003 -->|"contains"| CMP010
    SYS003 -->|"contains"| CMP011
    SYS003 -->|"contains"| CMP012
    SYS003 -->|"contains"| CMP013
    SYS003 -->|"contains"| CMP014
    SYS003 -->|"contains"| CMP015
    SYS003 -->|"contains"| CMP016
    SYS003 -->|"contains"| CMP017
    SYS003 -->|"contains"| CMP018
    SYS003 -->|"contains"| CMP021
    SYS003 -->|"contains"| CMP022
    SYS003 -->|"contains"| CMP023
    SYS003 -->|"contains"| CMP024
    SYS003 -->|"contains"| CMP025
    SYS003 -->|"contains"| CMP026
    SYS003 -->|"contains"| CMP029
    SYS003 -->|"contains"| CMP030
    SYS003 -->|"contains"| CMP031
    SYS003 -->|"contains"| CMP032
    SYS003 -->|"contains"| CMP033
    SYS003 -->|"contains"| CMP034
    SYS003 -->|"contains"| CMP035
    SYS003 -->|"contains"| CMP036
    SYS003 -->|"contains"| CMP037
    SYS003 -->|"contains"| CMP038
    SYS003 -->|"contains"| CMP039
    SYS003 -->|"contains"| CMP040
    SYS003 -->|"contains"| CMP041
    SYS003 -->|"contains"| CMP042
    SYS003 -->|"contains"| CMP043
    SYS003 -->|"contains"| CMP044
    SYS003 -->|"contains"| CMP045
    SYS003 -->|"contains"| CMP046
    SYS003 -->|"contains"| CMP047
    SYS003 -->|"contains"| CMP048
    SYS003 -->|"contains"| CMP049
    SYS003 -->|"contains"| CMP050
    SYS003 -->|"contains"| CMP051
    SYS003 -->|"contains"| CMP052
    SYS003 -->|"contains"| CMP053
    SYS003 -->|"contains"| CMP054
    UC001 -->|"feeds"| SYS003
    SYS003 -->|"feeds"| SYS001
    SYS003 -->|"feeds"| SYS002
    SYS004 -->|"feeds"| SYS005
    SYS005 -->|"contains"| CMP028
    SYS008 -->|"contains"| CMP055
    SYS008 -->|"contains"| CMP056
    SYS008 -->|"contains"| CMP057
    SYS008 -->|"contains"| CMP058
```

| System | Name | Type | Where | Supply | Parts | Installed |
|---|---|---|---|---|---|---|
| SYS001 | Air-source heat pump | heating | Willow Cottage (BLD001) | Mains electricity (UC001) | CMP001, CMP002, CMP004, CMP005, CMP019, CMP020, CMP059, CMP060, CMP061, CMP062, CMP063, CMP064, CMP065 | 2023-03-14 |
| SYS002 | Domestic hot water | hot-water | Utility room (RM007) | Mains water (UC002) | CMP002, CMP006, CMP007, CMP027 | 2023-03-14 |
| SYS003 | Electrical distribution | electrical-distribution | Utility room (RM007) | Mains electricity (UC001) | CMP003, CMP008, CMP009, CMP010, CMP011, CMP012, CMP013, CMP014, CMP015, CMP016, CMP017, CMP018, CMP021, CMP022, CMP023, CMP024, CMP025, CMP026, CMP029, CMP030, CMP031, CMP032, CMP033, CMP034, CMP035, CMP036, CMP037, CMP038, CMP039, CMP040, CMP041, CMP042, CMP043, CMP044, CMP045, CMP046, CMP047, CMP048, CMP049, CMP050, CMP051, CMP052, CMP053, CMP054 | - |
| SYS004 | Rainwater harvesting | rainwater-collection | Compost corner (OZ008) | - | - | 2024-05-02 |
| SYS005 | Garden irrigation | irrigation | Vegetable garden (OZ005) | - | CMP028 | - |
| SYS006 | Septic tank | sewage | Lower meadow (OZ006) | - | - | 1978-06-01 |
| SYS007 | Drive security | security | Front garden (OZ002) | - | - | 2025-10-04 |
| SYS008 | Sitting room wood-burning stove | heating | Sitting room (RM003) | - | CMP055, CMP056, CMP057, CMP058 | 2018-10-15 |

### Utility connections

| Connection | Name | Type | Provider | Charged to |
|---|---|---|---|---|
| UC001 | Mains electricity | electricity | Westcombe Power | Electricity (CC001) |
| UC002 | Mains water | water-supply | Brackwater Water | Water and drainage (CC002) |
| UC003 | Fibre broadband | fiber-internet | Combe Fibre | Broadband (CC003) |

### Monitoring

| Device | Name | Monitors | Controls | Where |
|---|---|---|---|---|
| IOT001 | Hall thermostat | Air-source heat pump (SYS001) | Air-source heat pump (SYS001) | Entrance hall (RM002) |
| IOT002 | Vegetable bed moisture sensor | Garden irrigation (SYS005) | - | Vegetable garden (OZ005) |
| IOT003 | Orchard frost station | Garden irrigation (SYS005) | - | Orchard (OZ004) |
| IOT004 | Gate camera | Drive security (SYS007) | - | Front garden (OZ002) |
| IOT005 | Pear moisture sensor | Garden irrigation (SYS005) | - | Orchard (OZ004) |

## Maintenance schedule

### building (2)

| Task | Name | Target | When | Season | Priority | Duration | Cost | Last done |
|---|---|---|---|---|---|---|---|---|
| MT004 | Gutter and downpipe clear | Willow Cottage (BLD001) | First Saturday in November, every year | autumn | high | 120 min | - | 2025-11-01 |
| MT005 | Retaining wall inspection | West retaining wall (BS005) | Every April | spring | medium | 45 min | - | - |

### infrastructure (4)

| Task | Name | Target | When | Season | Priority | Duration | Cost | Last done |
|---|---|---|---|---|---|---|---|---|
| MT001 | Heat pump annual service | Air-source heat pump (SYS001) | Second Monday in September, every year | autumn | high | 90 min | 180 GBP | 2025-09-08 |
| MT007 | Septic tank desludge | Septic tank (SYS006) | Every May | spring | high | 60 min | 260 GBP | 2025-05-14 |
| MT010 | Annual chimney sweep | Sitting room wood-burning stove (SYS008) | Third Monday in September, every year | autumn | high | 60 min | 95 GBP | 2025-09-22 |
| MT008 | Rainwater filter clean | Rainwater harvesting (SYS004) | First Saturday in March, every year | spring | medium | 30 min | - | - |

### garden (4)

| Task | Name | Target | When | Season | Priority | Duration | Cost | Last done |
|---|---|---|---|---|---|---|---|---|
| MT002 | Hedge trim | Beech hedge (PTG001) | Third Saturday in August, every year | summer | medium | 240 min | - | 2025-08-16 |
| MT003 | Orchard winter prune | Bramley apple (SPM003) | First Saturday in February, every year | winter | medium | 180 min | - | 2026-02-07 |
| MT009 | Pear mulch and feed | Conference pear (SPM004) | Third Saturday in March, every year | spring | medium | 60 min | - | 2025-03-15 |
| MT006 | Meadow hay cut | Hay meadow (PTG005) | Third Saturday in July, every year | summer | low | 300 min | - | 2025-07-19 |

### Cost categories

| Category | Name | Annual budget | Charged from the schedule above |
|---|---|---|---|
| CC001 | Electricity | 1740 GBP | 180 GBP |
| CC002 | Water and drainage | 504 GBP | 260 GBP |
| CC003 | Broadband | 456 GBP | - |
| CC004 | Chimney sweep | 95 GBP | 95 GBP |

## Planned work

### approved (2)

| Change | Name | Priority | Planned | Affects | Cost |
|---|---|---|---|---|---|
| ECH001 | Rebuild the bulging section of the east wall | high | 2026-10-05 to 2026-10-16 | BS003, OZ004, BS003 | 2400 GBP |
| ECH003 | Add garden gazebo, enlarge front lawn, and transplant borders | medium | 2026-10-20 to 2026-10-30 | OZ002, PTG003, PTG007, OZ002, OZ005, OZ002, PTG003, PTG007 | 4800 GBP |

### proposed (2)

| Change | Name | Priority | Planned | Affects | Cost |
|---|---|---|---|---|---|
| ECH004 | Plant north-east boundary screening hedge along post-and-rail fence | medium | - | BS002, BS002 | 195 GBP |
| ECH002 | Extend rainwater harvesting to the barn roof | low | - | BLD002, SYS004, OZ007, SYS004 | 900 GBP |

### Risks

| Risk | Name | Category | Severity | Status | Threatens | Mitigation |
|---|---|---|---|---|---|---|
| RSK001 | Frost damage to orchard blossom | operational | moderate | monitoring | EF002, IOT003, OZ004, SPM003, SPM004, SPM010 | The orchard stops short of the meadow, and the two most exposed trees are the pear and the youngest apple. Fleece is kept for forecast frosts after the first blossom. |

### Open issues

| Issue | Name | Severity | Status | Affects |
|---|---|---|---|---|
| ISS001 | East wall bulging near the south end | moderate | open | BS003, NP002 |

## Context

### People

| Person | Name | Type | Role | Company |
|---|---|---|---|---|
| PRS001 | The owner | owner | Owner-occupier | - |
| PRS002 | Brackwater Heating | service-provider | Heat pump servicing and plumbing | Brackwater Heating Ltd |
| PRS003 | Hollybank household | neighbor | - | - |

### Regulatory requirements

| Requirement | Name | Type | Inspection | Last | Next due | Applies to |
|---|---|---|---|---|---|---|
| REG001 | Fixed electrical installation inspection | electrical-safety | - | 2024-11-12 | 2029-11-12 | BLD001, BLD002, SYS003 |
| REG002 | Annual chimney sweep and flue check | chimney-sweep | - | 2025-09-22 | 2026-09-22 | BLD001, SYS008 |

### Warranties

| Warranty | Name | Manufacturer | From | To | Covers |
|---|---|---|---|---|---|
| WRT001 | Heat pump installation warranty | Northwind | 2023-03-14 | 2030-03-13 | CMP001, CMP002, SYS001, SYS002 |

### Environmental factors

| Factor | Name | Type | Affects | Notes |
|---|---|---|---|---|
| EF001 | South-westerly prevailing wind | prevailing-wind | OZ005, OZ006 | Open fetch across the meadow, so the vegetable garden needs the hedge on its south-west corner. |
| EF002 | Frost pocket in the lower meadow | frost-pocket | OZ004, OZ006 | Cold air drains down the 6.4 m fall and settles at the stream, which is why the orchard stops short of the meadow. |
| EF003 | Erosion on the south-west bank | erosion-risk | OZ005 | The steepest part of the fall crosses the vegetable garden; the terrace risers wash out where they are not planted. |

## Model coverage

32 finding(s) from 5 rule(s). Each names something the schema leaves optional and this model does not say. One example per rule is shown; `realm-check` prints them all.

| Rule | Severity | Findings | Example |
|---|---|---|---|
| component-without-replacement-basis | info | 15 | Component "CMP004" (Ground-floor heating manifold) has no installation date, expected lifespan or warranty - nothing supports a replacement estimate. |
| planting-without-care-profile | warn | 4 | Planting "PTG002" (Raised vegetable beds) has no care profile - the whole group appears on no maintenance calendar. |
| specimen-without-care-profile | warn | 7 | Specimen "SPM002" (Lane oak) has no care profile - it will appear on no maintenance calendar. |
| system-without-maintenance | info | 3 | System "SYS002" (Domestic hot water) is the target of no maintenance task - it appears on no calendar and in no schedule. |
| system-without-parts | warn | 3 | System "SYS004" (Rainwater harvesting) has no parts recorded - nothing says what it is made of. |

## Catalogue

| Plane | Entities |
|---|---|
| context | 14 |
| infrastructure | 114 |
| nature | 26 |
| operations | 17 |
| topology | 89 |
| (cross-cutting) | 8 |

| Type | Count | Plane |
|---|---|---|
| component | 65 | infrastructure |
| pipe_run | 25 | infrastructure |
| room | 15 | topology |
| specimen | 11 | nature |
| maintenance_task | 10 | operations |
| outdoor_zone | 10 | topology |
| system | 8 | infrastructure |
| planting | 7 | nature |
| boundary_segment | 5 | topology |
| cable_run | 5 | infrastructure |
| iot_device | 5 | infrastructure |
| neighbor_property | 5 | context |
| cost_category | 4 | operations |
| estate_change | 4 | - |
| species_care_profile | 4 | nature |
| environmental_factor | 3 | context |
| floor | 3 | topology |
| person | 3 | context |
| utility_connection | 3 | infrastructure |
| wing | 3 | topology |
| biomass_flow | 2 | nature |
| building | 2 | topology |
| event | 2 | - |
| network_node | 2 | infrastructure |
| regulatory_requirement | 2 | operations |
| road_corridor | 2 | context |
| soil_profile | 2 | nature |
| equipment | 1 | topology |
| issue | 1 | - |
| network_link | 1 | infrastructure |
| parcel | 1 | topology |
| risk | 1 | - |
| shared_concern | 1 | context |
| warranty | 1 | operations |

219 authored entities, 49 derived.

49 further entities form the construction layer (41 wall_segment, 5 roof_plane, 3 floor_slab). They are derived from the rooms, wings and floors above rather than authored, and are summarised rather than listed - pass --geometry to enumerate them.
