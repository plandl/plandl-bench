# Every model's plan

Made by `npm run report`, best score first. Rooms, walls, doors and furniture are the model's; PlanDL only draws them.

**Red is what PlanDL's checker finds wrong in the plan itself**, such as furniture on other furniture or a room without a door.
It finds nothing wrong in the right plan. Left out are wardrobes a few centimetres short of a wall, and what has no
spot in a drawing: unused grid lines, and an overall size that differs from the grid's. The checker has not seen the
picture, so a missing window or a room in the wrong place is not red: compare with the right plan.

## The right plan

![The right plan](drawings/right-plan.svg)

## Claude Fable 5.2: 96.5

![Claude Fable 5.2's plan](drawings/claude-fable-5.2.svg)

1. The wardrobe in Hall1 (line 71) is only 500mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
2. The wardrobe in Entry is only 550mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.

## GPT-6.2 Sol: 96.5

![GPT-6.2 Sol's plan](drawings/gpt-6.2-sol.svg)

1. The only way into Bedroom1 is through Dressing room 1 (DressingRoom1). It is also next to Living and Office: a door there would avoid this.
2. The wardrobe in Dressing room 1 (DressingRoom1) (line 76) is only 590mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
3. The wardrobe in Dressing room 1 (DressingRoom1) (line 77) is only 590mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
4. The corner shower in Bathroom2 does not stand in a corner of the room: its upper end stops 4mm short of the wall beside it; use OFFSET=654mm. (PENTAGON=END puts the corner at its upper end.)
5. The wardrobe in Dressing room 2 (DressingRoom2) (line 89) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
6. The wardrobe in Dressing room 2 (DressingRoom2) (line 90) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
7. The wardrobe in Dressing room 2 (DressingRoom2) (line 91) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
8. The cabinet in Living (line 101) stands in front of the opening between Living and Hall. Keep 800mm free there to walk through.
9. The wardrobe in Bedroom2 is only 595mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
10. The corner shower in Bathroom3 does not stand in a corner of the room: its right end stops 11mm short of the wall beside it; use OFFSET=876mm. (CORNER=END puts the corner at its right end.)

## GPT-6.3 Astra: 95.9

![GPT-6.3 Astra's plan](drawings/gpt-6.3-astra.svg)

1. The only way into Bedroom1 is through Dressing room 1 (DressingRoom1). It is also next to Living / dining / kitchen (LivingDiningKitchen) and Study: a door there would avoid this.
2. The wardrobe in Study is only 400mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
3. The shower in Bathroom1 is 880mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
4. The wardrobe in Dressing room 2 (DressingRoom2) (line 96) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
5. The wardrobe in Dressing room 2 (DressingRoom2) (line 97) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
6. The wardrobe in Dressing room 2 (DressingRoom2) (line 98) is only 280mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
7. The oven in Living / dining / kitchen (LivingDiningKitchen) stands in front of the opening between Hall and Living / dining / kitchen (LivingDiningKitchen). Keep 800mm free there to walk through.
8. The shower in Bathroom2 is 655mm from the wall in front of it. Keep 700mm free there to step out, over a width of at least 400mm (now 0mm).
9. The washing machine in Bathroom2 is 85mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 400mm (now 0mm).
10. The sink in Bathroom3 is 50mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 500mm).

## Gemini 4 Neon: 95.9

![Gemini 4 Neon's plan](drawings/gemini-4-neon.svg)

1. Bathroom1_Top is too small for a bathroom: it is 0.95m wide (at least 1.4m).
2. The wardrobe in Hall stands in front of the opening between Living and Hall. Keep 800mm free there to walk through.
3. The island in Living is 50mm from the right side of the table. Keep 700mm free there to walk past.
4. The cabinet in Living (line 96) is 970mm from the front of the island. Keep 1000mm free there to work at it.
5. The column at X line 5, Y line 9 (8.43m, 12.88m) is 1078mm from the corner of the table on Terrace. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). Move one of them.
6. The table on Terrace is 800mm from the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
7. A chair at the table on Terrace stands in front of the door between Living and Terrace, 450mm away. Keep 800mm free there to walk through.
8. The cabinet in Closet2 (line 113) stands in front of the opening between Closet2 and Living. Keep 800mm free there to walk through.
9. The cabinet in Closet2 (line 114) is 750mm from the front of another cabinet (line 113). Keep 1000mm free there to open it and work there.
10. The cabinet in Closet2 (line 114) stands in front of the opening between Closet2 and Living. Keep 800mm free there to walk through.
11. The bench in Sauna is 400mm from the front of the sauna heater. Keep 500mm free there so nothing near it can catch fire. If its manual gives another distance, write that as CLEARANCE on the HEATER.
12. The bed in Bedroom2 is 500mm from the front of the wardrobe. Keep 900mm free there to open its doors.
13. The desk in Bedroom2 is 100mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
14. The toilet in Bathroom3 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 25mm off it. Make OFFSET at least 175mm.
15. The sink in Bathroom3 is 400mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 450mm).
16. The bed in Bedroom3 is 100mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.

## Qwen4 Max: 92.5

![Qwen4 Max's plan](drawings/qwen4-max.svg)

1. Bathroom2South is too small for a bathroom: it is 1.27m wide (at least 1.4m).
2. Nobody can get to Bathroom2 from outside: its doors lead only to Sauna, which cannot be reached either.
3. Nobody can get to Sauna from outside: its doors lead only to Bathroom2, which cannot be reached either.
4. The door on Hall_RIGHT at OFFSET 1650mm spans the walls of Bathroom2South and Bathroom2. Move it so it opens onto one room.
5. A chair at the table on Terrace stands in front of the door between Living and Terrace, 580mm away. Keep 800mm free there to walk through.
6. The TV stand in Living is 490mm from the front of the coffee table. Keep 700mm free there to walk past.
7. The wardrobe in Bedroom1 (line 79) is 500mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
8. The wardrobe in Bedroom1 (line 80) is 550mm from the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
9. The bed in Bedroom3 stands right against the wall on its left side. Keep 600mm free there to get in and out and make the bed.
10. The shower in Bathroom1 is 800mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
11. The sink in Bathroom2 stands in front of the door between Sauna and Bathroom2, 770mm away. Keep 800mm free there to walk through.
12. The sink in Bathroom3 is 450mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 500mm).

## Claude Opus 5.5: 91.6

![Claude Opus 5.5's plan](drawings/claude-opus-5.5.svg)

1. Bedroom 1 (Bed1) has no bed. Add BED (2000mm deep).
2. Nobody can get to Bathroom 2 (Bath2) from outside: its doors lead only to Sauna, which cannot be reached either.
3. Nobody can get to Sauna from outside: its doors lead only to Bathroom 2 (Bath2), which cannot be reached either.
4. The door on Entry_RIGHT at OFFSET 1800mm spans the walls of BathLow and Bath2. Move it so it opens onto one room.
5. The TV stand in Living is 490mm from the back of the coffee table. Keep 700mm free there to walk past.
6. The bed in Bedroom 3 (Bed3) is 890mm from the front of the wardrobe. Keep 900mm free there to open its doors.

## Kimi K3.1 Pro: 91.0

![Kimi K3.1 Pro's plan](drawings/kimi-k3.1-pro.svg)

1. The door between Hall1 and CentralLiving blocks the door between Bedroom2 and Hall1 when it stands open: it covers 504mm of the 660mm you walk through, 230mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
2. The bed in Bedroom1 is 750mm from the front of the wardrobe (line 70). Keep 900mm free there to open its doors.
3. The wardrobe in Bedroom1 (line 69) stands right against the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
4. The fridge in CentralLiving stands in front of the opening between Hall2 and CentralLiving. Keep 800mm free there to walk through.
5. The corner shower in Bathroom1 is 740mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
6. The wardrobe in EntranceHall stands in front of the door between MiddleRoom and EntranceHall, 700mm away. Keep 800mm free there to walk through.
7. The wardrobe in EntranceHall stands in front of the door between Porch and EntranceHall, 100mm away. Keep 800mm free there to walk through.
8. The wardrobe in EntranceHall is only 500mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
9. The corner shower in Bathroom2 does not stand in a corner of the room: its right end stops 25mm short of the wall beside it; use OFFSET=1105mm. (PENTAGON=END puts the corner at its right end.)
10. The bench in Sauna is 475mm from the front of the sauna heater. Keep 500mm free there so nothing near it can catch fire. If its manual gives another distance, write that as CLEARANCE on the HEATER.
11. The toilet in Bathroom3 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 20mm off it. Make OFFSET at least 170mm.
12. The bed in Bedroom3 stands right against the wall on its left side. Keep 600mm free there to get in and out and make the bed.
13. A nightstand of the bed in Bedroom3 is 745mm from the front of the desk. Keep 900mm free there to pull out the chair and stand up.

## Gemini 4 Carbon: 80.0 (94.5 without the cap)

![Gemini 4 Carbon's plan](drawings/gemini-4-carbon.svg)

1. There is no shower next to Sauna. Bathers shower before and after the sauna: add a SHOWER in Bathroom2, or a door from the sauna to a room with one.
2. The door between Hall1 and Living blocks the door between Bedroom1 and Hall1 when it stands open: it covers 475mm of the 750mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. A chair at the table on Terrace is in the way of the door between Living and Terrace as it opens. The door sweeps 800mm into Terrace: move one of them.
4. The column at X line 5, Y line 10 (8.35m, 12.58m) is 610mm from the corner of the table on Terrace. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). Move one of them.
5. The table on Terrace is 830mm from the wall in front of it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[BACK,START,END] and it may stand against the wall.
6. A chair at the table on Terrace stands in front of the door between Living and Terrace, 480mm away. Keep 800mm free there to walk through.
7. The TV stand in Living is 600mm from the back of the coffee table. Keep 700mm free there to walk past.
8. The cabinet in Pantry (line 119) is 975mm from the wall in front of it. Keep 1000mm free there to open it and work there.
9. The cabinet in Pantry (line 120) is 675mm from the front of another cabinet (line 119). Keep 1000mm free there to open it and work there.
10. The cabinet in Pantry (line 120) is 975mm from the wall in front of it. Keep 1000mm free there to open it and work there.
11. The bench in Sauna is 400mm from the front of the sauna heater. Keep 500mm free there so nothing near it can catch fire. If its manual gives another distance, write that as CLEARANCE on the HEATER.
12. The desk in Bedroom2 is 100mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
13. The wardrobe in Bedroom2 is 350mm from the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
14. The sink in Bathroom3 is 350mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 450mm).
15. The bed in Bedroom3 is 50mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.
16. The desk in Bedroom3 is 500mm from the right side of the bed. Keep 600mm free there to get in and out and make the bed.

## GPT-6.1 Terra: 80.0 (93.9 without the cap)

![GPT-6.1 Terra's plan](drawings/gpt-6.1-terra.svg)

1. The only way into Bedroom1 is through Dressing1. It is also next to Living and Study: a door there would avoid this.
2. The door between Dressing1 and Living blocks the door between Bedroom1 and Dressing1 when it stands open: it covers 570mm of the 720mm you walk through, 285mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The door between Bath2 and Sauna opens into the sauna. It must open outward, so a bather who faints against it cannot block it: write OPENING=INWARD.
4. The wardrobe in Hall stands in front of the door between Dressing2 and Hall. Keep 800mm free there to walk through.
5. The wardrobe in Hall stands in front of the door between Hall and Porch, 450mm away. Keep 850mm free there to walk through.
6. WARDROBE on Hall_LEFT (OFFSET 450mm, WIDTH 2450mm) stands right in front of the door on Dressing2Nook_RIGHT (OFFSET 330mm, WIDTH 750mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
7. The corner bathtub in Bath2 overlaps the washing machine by 515 x 600mm. Move one of them.
8. The corner bathtub in Bath2 is in the way of the door between Bath2 and Hall as it opens. The door sweeps 650mm into Bath2: move one of them.
9. The corner bathtub in Bath2 stands right against the front of the washing machine. Keep 900mm free there to open its door and load it.
10. The corner bathtub in Bath2 stands in front of the door between Bath2 and Hall. Keep 800mm free there to walk through.
11. The sink in Bath3 is 160mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 560mm).

## Gemini 4 Hydrogen: 80.0 (85.6 without the cap)

![Gemini 4 Hydrogen's plan](drawings/gemini-4-hydrogen.svg)

1. Nobody can get to Bedroom1 from outside: its doors lead only to Dressing, which cannot be reached either.
2. The only way into Bedroom1 is through Dressing. It is also next to Living and Office: a door there would avoid this.
3. Nobody can get to Bathroom1 from outside: its doors lead only to Dressing, which cannot be reached either.
4. Nobody can get to Dressing from outside: its doors lead only to Bedroom1, Bathroom1, which cannot be reached either.
5. The shower in Bathroom1 is 750mm from the front of the cabinet (line 58). Keep 1000mm free there to open it and work there.
6. The wardrobe in Dressing stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
7. The wardrobe in Storage is 880mm from the wall in front of it. Keep 900mm free there to open its doors.
8. The shower in Bathroom2 is 60mm from the front of the toilet. Keep 600mm free there to sit down and stand up.
9. The washing machine in Bathroom2 stands right against the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 200mm).
10. The washing machine in Bathroom2 stands in front of the opening between Utility and Bathroom2. Keep 800mm free there to walk through.
11. WASHER on Bathroom2_RIGHT (OFFSET 2400mm, WIDTH 600mm) stands right in front of the opening on Utility_LEFT (OFFSET 0mm, WIDTH 650mm), so nobody can walk through. Either the furniture or the opening is in the wrong place.
12. A chair at the table on Terrace stands in front of the door between Living and Terrace, 550mm away. Keep 800mm free there to walk through.
13. The desk in Bedroom2 is 100mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
14. The sink in Bathroom3 is 90mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 450mm).
15. The bed in Bedroom3 stands right against the wall on its left side. Keep 600mm free there to get in and out and make the bed.

## GLM 5.3 Flash: 80.0 (80.8 without the cap)

![GLM 5.3 Flash's plan](drawings/glm-5.3-flash.svg)

1. The only way into Bedroom (Bedroom1) is through Dressing (Dressing1) or Bathroom (Bathroom1). It is also next to Living / Kitchen (Living) and Study (Office): a door there would avoid this.
2. The door between Bedroom (Bedroom1) and Dressing (Dressing1) blocks the door between Bathroom (Bathroom1) and Bedroom (Bedroom1) when it stands open: it covers 550mm of the 700mm you walk through, 150mm from the wall. Write HINGE=LEFT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The door between Hall (Corridor3) and Living / Kitchen (Living) blocks the door between Bedroom (Bedroom2) and Hall (Corridor3) when it stands open: it covers 650mm of the 700mm you walk through, 150mm from the wall. Write HINGE=LEFT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
4. The wardrobe in Dressing (Dressing2) stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
5. The sink in Bathroom (Bath2) stands right against the entry of the corner shower. Keep 700mm free there to step out.
6. The wardrobe in Store (Store2) is 850mm from the wall in front of it. Keep 900mm free there to open its doors.
7. The island in Living / Kitchen (Living) is 980mm from the front of the fridge. Keep 1000mm free there to open its door.
8. The island in Living / Kitchen (Living) is 90mm from the right side of the table. Keep 700mm free there to walk past.
9. The toilet in Bathroom (Bathroom3) is in the way of the door between Bathroom (Bathroom3) and Hall (Corridor3) as it opens. Keep it out of OFFSET 1340mm-2240mm on that wall.
10. The toilet in Bathroom (Bathroom3) is 598mm from the entry of the corner shower. Keep 700mm free there to step out.
11. The toilet in Bathroom (Bathroom3) stands in front of the door between Bathroom (Bathroom3) and Hall (Corridor3). Keep 800mm free there to walk through.
12. A chair at the desk in Bedroom (Bedroom3) is 450mm from the right side of the bed. Keep 600mm free there to get in and out and make the bed.
13. The table on Veranda is 770mm from the wall in front of it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). Move it 330mm away from that wall: PADDING=460mm. If nobody sits on that side, write CHAIRS=[BACK] and it may stand against the wall.

## Muse Ember 1.1: 76.6

![Muse Ember 1.1's plan](drawings/muse-ember-1.1.svg)

1. Bedroom2 has no bed. Add BED (2000mm deep).
2. The door between Hall4 and Living blocks the door between Bedroom4 and Hall4 when it stands open: it covers 650mm of the 800mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The door between Living and Hall2 opens into Hall2, where it gets in the way of people walking past. Make it open into Living: write BETWEEN=[Hall2,Living].
4. The door between Living and Hall1 blocks the door between Bedroom1 and Living when it stands open: it covers 650mm of the 800mm you walk through, 150mm from the wall. Write HINGE=LEFT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
5. The wardrobe in Bedroom2 stands in front of the window (line 35), 162mm away. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
6. A chair at the desk in Bedroom3 is 333mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
7. The bed in Bedroom4 is 200mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.
8. The sofa in Living is 100mm from the front of the coffee table. Leave at least 300mm between a coffee table and the seat.
9. The sofa in Living is 1050mm from the front of the TV stand. Keep 1200mm free there so nothing stands in front of the screen.
10. The TV stand in Living is 350mm from the back of the coffee table. Keep 700mm free there to walk past.
11. The TV stand in Living stands in front of the door between Bedroom1 and Living. Keep 800mm free there to walk through.
12. The cooktop in Living has too little worktop beside it to put hot pans down: 700mm on its left side and 200mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Move it to OFFSET=8100mm.
13. The shower in Bathroom1 is 100mm from the front of the toilet. Keep 600mm free there to sit down and stand up.
14. The toilet in Bathroom2 is 456mm from the wall in front of it. Keep 600mm free there to sit down and stand up.
15. The bathtub in Bathroom2 is 500mm from the front of the sink. Keep 700mm free there to stand at it.
16. The bathtub in Bathroom3 is 392mm from the front of the sink. Keep 700mm free there to stand at it.
17. The wardrobe in Storage1 is in the way of the door between Storage1 and Hall2 as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
18. The wardrobe in Storage1 is 800mm from the wall in front of it. Keep 900mm free there to open its doors.
19. The wardrobe in Storage1 stands in front of the door between Storage1 and Hall2. Keep 800mm free there to walk through.
20. The wardrobe in Storage1 stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.

## GLM 5.4: 75.3

![GLM 5.4's plan](drawings/glm-5.4.svg)

1. Bath629 has no sink. Add SINK (600mm deep).
2. The door between Bedroom1196 and Living blocks the door between Bath699 and Bedroom1196 when it stands open: it covers 600mm of the 700mm you walk through, 150mm from the wall. Write HINGE=LEFT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The wardrobe in Closet682 is 820mm from the wall in front of it. Keep 900mm free there to open its doors.
4. The wardrobe in Closet682 stands in front of the door between Closet682 and Living, 100mm away. Keep 800mm free there to walk through.
5. The toilet in Bath629 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 25mm off it. Make OFFSET at least 175mm.
6. The cabinet in Pantry392 is 900mm from the wall in front of it. Keep 1000mm free there to open it and work there.
7. The oven in Pantry392 stands in front of the door between Pantry392 and Storage259, 750mm away. Keep 800mm free there to walk through.
8. The wardrobe in Storage259 is in the way of the door between Storage259 and Living as it opens. The door sweeps 750mm into Storage259: move one of them.
9. The wardrobe in Storage259 is 270mm from the wall in front of it. Keep 900mm free there to open its doors.
10. The wardrobe in Storage259 stands in front of the door between Storage259 and Living. Keep 800mm free there to walk through.
11. The bed in Bedroom1293 is 200mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed. Move it 400mm away from that wall: OFFSET=600mm.
12. The bed in Bedroom1295 is 300mm from the front of the wardrobe. Keep 900mm free there to open its doors.
13. A chair at the desk in Bedroom1295 is 300mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
14. The TV stand in Living is 440mm from the front of the coffee table. Keep 700mm free there to walk past.
15. A chair at the table in Living is 700mm from the front of the cabinet. Keep 1000mm free there to open it and work there.

## Muse Wonder: 74.9

![Muse Wonder's plan](drawings/muse-wonder.svg)

1. The door between 43.36 m2 living (Living) and 6.82 m2 hall (HallBottom) opens into 6.82 m2 hall (HallBottom), where it gets in the way of people walking past. Make it open into 43.36 m2 living (Living): write BETWEEN=[HallBottom,Living].
2. The door between 6.82 m2 hall (HallBottom) and 43.36 m2 living (Living) blocks the door between 11.96 m2 bedroom (BedroomLeft) and 6.82 m2 hall (HallBottom) when it stands open: it covers 450mm of the 800mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The door between 7.92 m2 room (Room792) and 5.51 m2 room (Room551) and the door between 7.92 m2 room (Room792) and 4.57 m2 porch (Porch) hit each other when they open. Move one of them, or change its HINGE or OPENING.
4. The door between 3.16 m2 hall (HallRight) and 43.36 m2 living (Living) blocks the door between 12.93 m2 bedroom (BedroomBR) and 3.16 m2 hall (HallRight) when it stands open: it covers 650mm of the 800mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
5. The window in 43.36 m2 living (Living) (line 38) overlaps the door between 25.47 m2 terrace (TerraceTop) and 43.36 m2 living (Living) by 800mm. It sticks 100mm out of the window's left end. To set it into the window, write WALL=TerraceTop_BOTTOM OFFSET=200mm in place of BETWEEN, or WIDTH=2600mm and OFFSET=400mm on the window.
6. The window on Living_BOTTOM looks into 5.51 m2 room (Room551), not outside. Put it in an outer wall.
7. The window in 7.92 m2 room (Room792) overlaps the door between 7.92 m2 room (Room792) and 4.57 m2 porch (Porch) by 200mm. It sticks 700mm out of the window's left end. To set it into the window, write WIDTH=1400mm and OFFSET=100mm on the window, or make the door at most WIDTH=700mm.
8. The coffee table in 14.88 m2 room (TopLeft) is 200mm from the front of the sofa. Leave at least 300mm between a coffee table and the seat.
9. The wardrobe in 6.82 m2 hall (HallBottom) stands in front of the opening between 5.51 m2 room (Room551) and 6.82 m2 hall (HallBottom). Keep 800mm free there to walk through.
10. The wardrobe in 5.51 m2 room (Room551) stands in front of the door between 7.92 m2 room (Room792) and 5.51 m2 room (Room551). Keep 800mm free there to walk through.
11. The sofa in 43.36 m2 living (Living) stands in front of the door between 6.82 m2 hall (HallBottom) and 43.36 m2 living (Living), 200mm away. Keep 800mm free there to walk through.
12. SOFA on Living_LEFT (OFFSET 200mm, WIDTH 2200mm) stands right in front of the door on HallBottom_TOP (OFFSET 100mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
13. The cabinet in 43.36 m2 living (Living) (line 61) stands in front of the door between 3.16 m2 hall (HallRight) and 43.36 m2 living (Living). Keep 800mm free there to walk through.
14. The wardrobe in 12.95 m2 bedroom (BedroomTR) is only 400mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
15. The wardrobe in 12.93 m2 bedroom (BedroomBR) is only 400mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
16. The bed in 12.93 m2 bedroom (BedroomBR) is 300mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
17. The desk in 12.93 m2 bedroom (BedroomBR) is 100mm from the foot of the bed. Keep 600mm free there to walk round it.
18. The shower in 6.29 m2 bathroom (BathMid) is 600mm from the front of the sink. Keep 700mm free there to stand at it.
19. The sink in 6.29 m2 bathroom (BathMid) overlaps the toilet by 300 x 500mm. Move one of them.
20. The sink in 6.29 m2 bathroom (BathMid) stands right against the front of the toilet. Keep 600mm free there to sit down and stand up.
21. The corner bathtub in 6.29 m2 bathroom (BathMid) is 200mm from the front of the toilet. Keep 600mm free there to sit down and stand up.
22. The corner bathtub in 6.29 m2 bathroom (BathMid) stands in front of the door between 7.92 m2 room (Room792) and 6.29 m2 bathroom (BathMid). Keep 800mm free there to walk through.
23. BATHTUB on BathMid_BOTTOM (OFFSET 0mm, WIDTH 1200mm) stands right in front of the door on Room792_RIGHT (OFFSET 2300mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place.

## Gemini 4 Argon: 72.9

![Gemini 4 Argon's plan](drawings/gemini-4-argon.svg)

1. The desk in Office stands in front of the door between Living and Office. Keep 800mm free there to walk through.
2. The coffee table in Office is 474mm from the front of the desk. Keep 900mm free there to pull out the chair and stand up.
3. The bed in Bedroom2 is 470mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed. Move it 130mm away from that wall: OFFSET=600mm.
4. The desk in Bedroom2 stands where the curtains of the window hang. They take 150mm from the wall and run 200mm past each side of the window.
5. The shower in Bathroom1 is 825mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
6. The wardrobe in WardrobeHall (line 48) stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
7. The wardrobe in WardrobeHall (line 49) is 540mm from the front of another wardrobe (line 48). Keep 900mm free there to open its doors.
8. The door from EntryHall to the outside overlaps the window in EntryHall by 600mm. It sticks 100mm out of the window's left end and 300mm out of its right end. To set it into the window, write WIDTH=1000mm and OFFSET=200mm on the window, or make the door at most WIDTH=600mm; to stand it beside the window, OFFSET=900mm.
9. The opening between EntryHall and Storage overlaps the door between Storage and EntryHall by 800mm. Move one of them.
10. The corner bathtub in Bathroom2 is in the way of the door between Bathroom2 and Sauna as it opens. The door sweeps 600mm into Bathroom2: move one of them.
11. The corner bathtub in Bathroom2 stands in front of the door between Bathroom2 and Sauna, 28mm away. Keep 800mm free there to walk through.
12. The bench in Sauna is 375mm from the wall in front of it. Keep 600mm free there to sit down and stand up. Its 2 tiers take 850mm (an upper bench 500mm and a lower one 350mm), and in front of the lowest bathers sit with their feet down and step up: with 600mm there they reach 1450mm from Sauna_BOTTOM, and Sauna has 1225mm. Write TIERS=1 with DEPTH=600mm, or stand it on a wall with more floor in front.
13. The bench in Sauna stands right against the front of the sauna heater. Keep 500mm free there so nothing near it can catch fire. If its manual gives another distance, write that as CLEARANCE on the HEATER.
14. The bench in Sauna stands in front of the door between Bathroom2 and Sauna. Keep 800mm free there to walk through.
15. BENCH on Sauna_BOTTOM (OFFSET 0mm, WIDTH 2100mm) stands right in front of the door on Bathroom2_RIGHT (OFFSET 300mm, WIDTH 700mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
16. The sauna heater in Sauna overlaps the bench by 500 x 75mm. Move one of them.
17. The sauna heater in Sauna stands right against the front of the bench. Keep 600mm free there to sit down and stand up.
18. The cabinet in Utility (line 68) is 865mm from the front of another cabinet (line 67). Keep 1000mm free there to open it and work there.
19. The TV stand in Living is 650mm from the back of the coffee table. Keep 700mm free there to walk past.
20. The TV stand in Living stands in front of the door between WardrobeHall and Living, 400mm away. Keep 800mm free there to walk through.
21. The island in Living is 900mm from the wall in front of it. Keep 1000mm free there to work at it. Move it 100mm away from that wall: PADDING=1600mm.
22. The desk in Bedroom3 is 300mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
23. The wardrobe in Bedroom3 is 100mm from the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
24. The bathtub in Bathroom3 stands right against the front of the sink. Keep 700mm free there to stand at it.
25. The bathtub in Bathroom3 is 575mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 0mm).
26. The sink in Bathroom3 overlaps the bathtub by 400 x 100mm. Move one of them.
27. The sink in Bathroom3 is 75mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 0mm).
28. The bed in Bedroom1 is 425mm from the wall at its foot. Keep 600mm free there to walk round it.
29. The bed in Bedroom1 is 200mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.
30. The desk in Bedroom1 is 500mm from the right side of the bed. Keep 600mm free there to get in and out and make the bed.

## DeepSeek V4.1 Flash 1214: 72.2

![DeepSeek V4.1 Flash 1214's plan](drawings/deepseek-v4.1-flash-1214.svg)

1. The TV stand in Living room (LivingTopLeft) is 609mm from the front of the coffee table. Keep 700mm free there to walk past.
2. The bed in Bedroom2 is 200mm from the front of the wardrobe. Keep 900mm free there to open its doors.
3. The wardrobe in Bedroom1 overlaps the bed by 200 x 350mm. Move one of them.
4. The wardrobe in Bedroom1 is 100mm from the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
5. A nightstand of the bed in Bedroom3 is in the way of the door between Bedroom3 and Corridor (CorridorRight) as it opens. The door sweeps 700mm into Bedroom3: move one of them.
6. The bed in Bedroom3 is 600mm from the front of the wardrobe. Keep 900mm free there to open its doors.
7. The bed in Bedroom3 stands in front of the door between WC (SmallWC) and Bedroom3, 50mm away. Keep 800mm free there to walk through.
8. A nightstand of the bed in Bedroom3 stands in front of the door between Bedroom3 and Corridor (CorridorRight), 600mm away. Keep 800mm free there to walk through.
9. The wardrobe in Bedroom3 is 700mm from the front of the desk. Keep 900mm free there to pull out the chair and stand up.
10. The wardrobe in Bedroom3 stands in front of the window (line 49), 50mm away. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
11. A chair at the desk in Bedroom3 is 372mm from the corner of the bed. Keep 600mm free there to walk round it.
12. The sofa in Living and kitchen (LivingKitchen) stands in front of the opening between Living and kitchen (LivingKitchen) and Hall, 500mm away. Keep 800mm free there to walk through.
13. SOFA on LivingKitchen_LEFT (OFFSET 500mm, WIDTH 2000mm) stands right in front of the opening on LivingKitchen_BOTTOM (OFFSET 175mm, WIDTH 1000mm), so nobody can walk through. Either the furniture or the opening is in the wrong place.
14. The toilet in Bathroom (Bath6) is 450mm from the wall in front of it. Keep 600mm free there to sit down and stand up.
15. The toilet in Bathroom (BathRight) is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 50mm off it. Make OFFSET at least 150mm.
16. The mirror in Bathroom (BathRight) hangs in front of the window, over 300mm of it. It would cover the glass: move it along the wall clear of it, OFFSET=1000mm or OFFSET=2400mm, or hang it on another wall.
17. A chair at the table on Terrace (TopTerrace) is in the way of the double door between Terrace (TopTerrace) and Living and kitchen (LivingKitchen) as it opens. Keep it out of OFFSET 3850mm-5450mm on that wall.
18. A chair at the table on Terrace (TopTerrace) stands in front of the double door between Terrace (TopTerrace) and Living and kitchen (LivingKitchen), 650mm away. Keep 800mm free there to walk through.

## Claude Sonnet 5.5: 69.0

![Claude Sonnet 5.5's plan](drawings/claude-sonnet-5.5.svg)

1. Bedroom 1 (BedTL) has no bed. Add BED (2000mm deep).
2. The bed in Bedroom 4 (BedBR) is 200mm from the wall at its foot. Keep 600mm free there to walk round it. Move it 400mm away from that wall: PADDING=1600mm.

## MiMo-V2.6-Pro: 65.2

![MiMo-V2.6-Pro's plan](drawings/mimo-v2.6-pro.svg)

1. Living / kitchen (Living) gets no daylight: it has no window, and no outer wall to put one in. Move it to the edge of the plan.
2. Nobody can get to Bedroom (Bedroom1) from outside: its doors lead only to Hall (Hall2), which cannot be reached either.
3. Nobody can get to Hall (Hall2) from outside: its doors lead only to Bedroom (Bedroom1), Bedroom (Bedroom2), Bathroom (Bathroom3), which cannot be reached either.
4. Nobody can get to Bathroom (Bathroom3) from outside: its doors lead only to Hall (Hall2), which cannot be reached either.
5. Nobody can get to Bedroom (Bedroom2) from outside: its doors lead only to Hall (Hall2), which cannot be reached either.
6. The sofa in Sitting room (Sitting) is 577mm from the front of the round table. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least).
7. The round table in Sitting room (Sitting) is 100mm from the front of the wardrobe. Keep 900mm free there to open its doors.
8. The wardrobe in Dressing room (Closet2) is in the way of the door between Dressing room (Closet2) and Entrance hall (Hall) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
9. The wardrobe in Dressing room (Closet2) is 750mm from the wall in front of it. Keep 900mm free there to open its doors.
10. The wardrobe in Dressing room (Closet2) stands in front of the door between Dressing room (Closet2) and Entrance hall (Hall). Keep 800mm free there to walk through.
11. The wardrobe in Dressing room (Closet2) stands in front of the window, 200mm away. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
12. The shoe bench in Entrance hall (Hall) stands in front of the door between Living / kitchen (Living) and Entrance hall (Hall), 350mm away. Keep 800mm free there to walk through.
13. The shower in Bathroom (Bathroom2) stands in front of the door between Bathroom (Bathroom2) and Entrance hall (Hall), 750mm away. Keep 800mm free there to walk through.
14. The sofa in Living / kitchen (Living) stands in front of the door between Main bedroom (MainBedroom) and Living / kitchen (Living). Keep 800mm free there to walk through.
15. SOFA on Living_LEFT (OFFSET 1050mm, WIDTH 2200mm) stands right in front of the door on MainBedroom_RIGHT (OFFSET 1190mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
16. A chair at the table in Living / kitchen (Living) is 970mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
17. The TV stand in Living / kitchen (Living) is 800mm from the right side of the table. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least).
18. The table in Dining room (Dining) is 710mm from the wall in front of it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[BACK,START,END] and it may stand against the wall.
19. The table in Dining room (Dining) is 800mm from the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
20. The wardrobe in Bedroom (Bedroom1) is 500mm from the corner of the bed. Keep 600mm free there to walk round it.
21. A chair at the desk in Bedroom (Bedroom1) is 250mm from the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
22. The desk in Bedroom (Bedroom2) stands right against the foot of the bed. Keep 600mm free there to walk round it.
23. The wardrobe in Bedroom (Bedroom2) stands right against the left side of the bed. Keep 600mm free there to get in and out and make the bed.
24. The wardrobe in Bedroom (Bedroom2) stands in front of the window (line 57), 450mm away. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.

## Claude Haiku 5.5: 64.9

![Claude Haiku 5.5's plan](drawings/claude-haiku-5.5.svg)

1. Bathroom3 has no sink. Add SINK (600mm deep).
2. The door between Hall and Living room (Living) blocks the door between Bedroom1 and Hall when it stands open: it covers 650mm of the 700mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The cooktop in Living room (Living) has too little worktop beside it to put hot pans down: 0mm on its left side and 0mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Put a CABINET at least 300mm wide on one side of it and 380mm on the other, or set it into one CABINET at least 1280mm wide.
4. The bed in Bedroom2 is 850mm from the front of the wardrobe. Keep 900mm free there to open its doors.

## Qwen4 35B A3B: 55.0

![Qwen4 35B A3B's plan](drawings/qwen4-35b-a3b.svg)

1. Nobody can get to 6.99 m2 (Bathroom1) from outside: its doors lead only to 6.82 m2 (Room682), which cannot be reached either.
2. Nobody can get to 6.82 m2 (Room682) from outside: its doors lead only to 6.99 m2 (Bathroom1), which cannot be reached either.
3. 43.36 m2 (Living) gets no daylight: it has no window, and no outer wall to put one in. Move it to the edge of the plan.
4. The door between 43.36 m2 (Living) and 7.92 m2 (Room792) opens into 7.92 m2 (Room792), where it gets in the way of people walking past. Make it open into 43.36 m2 (Living): write BETWEEN=[Room792,Living].
5. The door between 12.93 m2 (Bedroom2) and 3.92 m2 (Stair) opens into 3.92 m2 (Stair), where it gets in the way of people walking past. Make it open into 12.93 m2 (Bedroom2): write BETWEEN=[Stair,Bedroom2].
6. The window in 7.92 m2 (Room792) overlaps the door between 7.92 m2 (Room792) and 4.57 m2 (Porch) by 500mm. It sticks 400mm out of the window's left end. To set it into the window, write WALL=Room792_BOTTOM OFFSET=500mm in place of BETWEEN, or WIDTH=1600mm and OFFSET=100mm on the window.
7. The corner shower in 6.29 m2 (Bathroom2) is 225mm from the front of the toilet. Keep 600mm free there to sit down and stand up.
8. The cooktop in 12.95 m2 (Kitchen) has too little worktop beside it to put hot pans down: 300mm on its left side and 100mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Make the worktop round it at least 1280mm long, clear of sinks and tall units, or make the cooktop narrower.
9. The cooktop in 12.95 m2 (Kitchen) is under the window. Opening it means reaching over hot pans, a draught puts a flame out and curtains catch fire. Move it clear of the window, OFFSET=200mm, or move the window; for fixed glass, write CLEARANCE=0 on the window.
10. The bed in 12.93 m2 (Bedroom2) is 200mm from the wall on its upper side. Keep 600mm free there to get in and out and make the bed. Move it 400mm away from that wall: OFFSET=2000mm.

## Muse Spark 1.3: 46.2

![Muse Spark 1.3's plan](drawings/muse-spark-1.3.svg)

1. Bathroom2 is too small for a bathroom: it is 1.1m wide (at least 1.4m).
2. There is no shower next to Sauna392. Bathers shower before and after the sauna: add a SHOWER in Bedroom2, or a door from the sauna to a room with one.
3. The door between Living and Corridor2 opens into Corridor2, where it gets in the way of people walking past. Make it open into Living: write BETWEEN=[Corridor2,Living].
4. The window in Living (line 49) overlaps the door between Living and TerraceTop by 1150mm. It sticks 50mm out of the window's left end. To set it into the window, write WALL=Living_TOP OFFSET=3500mm in place of BETWEEN, or WIDTH=2050mm and OFFSET=3450mm on the window; to stand it beside the window, WALL=Living_TOP OFFSET=2300mm in place of BETWEEN.
5. The bed in Bedroom1 stands right against the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
6. The bed in Bedroom1 is 600mm from the front of the wardrobe. Keep 900mm free there to open its doors.
7. The bed in Bedroom2 is in the way of the door between Bedroom2 and Storage259 as it opens. Keep it out of OFFSET 1700mm-2500mm on that wall.
8. The bed in Bedroom2 stands right against the wall on its upper side. Keep 600mm free there to get in and out and make the bed.
9. The bed in Bedroom2 stands in front of the door between Bedroom2 and Storage259. Keep 800mm free there to walk through.
10. The bed in Bedroom3 stands right against the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
11. The bed in Bedroom3 stands right against the front of the wardrobe. Keep 900mm free there to open its doors.
12. The bed in Bedroom3 stands in front of the door between Bedroom3 and Corridor2. Keep 800mm free there to walk through.
13. The wardrobe in Bedroom3 overlaps the bed by 2000 x 700mm. Move one of them.
14. The round table in Office is 450mm from the front of the wardrobe. Keep 900mm free there to open its doors.
15. The cabinet in Living is in the way of the door between Living and TerraceTop as it opens. Keep it out of OFFSET 3450mm-4650mm on that wall.
16. The cabinet in Living stands in front of the door between Living and TerraceTop. Keep 1100mm free there to walk through.
17. The cooktop in Living is under the window (line 49). Opening it means reaching over hot pans, a draught puts a flame out and curtains catch fire. Move it clear of the window, OFFSET=2900mm, or move the window; for fixed glass, write CLEARANCE=0 on the window.
18. COOKTOP on Living_TOP (OFFSET 4000mm, WIDTH 600mm) stands right in front of the door on Living_TOP (OFFSET 3450mm, WIDTH 1200mm), with CABINET on Living_TOP, so nobody can walk through. Either the furniture or the door is in the wrong place.
19. The sofa in Living stands in front of the door between Office and Living. Keep 800mm free there to walk through.
20. SOFA on Living_LEFT (OFFSET 3000mm, WIDTH 2200mm) stands right in front of the door on Office_RIGHT (OFFSET 1500mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
21. The shower in Bathroom2 is 200mm from the wall in front of it. Keep 700mm free there to step out, over a width of at least 700mm (now 0mm).
22. The toilet in Bathroom2 is 400mm from the wall in front of it. Keep 600mm free there to sit down and stand up.
23. The sink in Bathroom2 is 500mm from the wall in front of it. Keep 700mm free there to stand at it.
24. The toilet in Bathroom1 is 100mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 200mm).
25. The toilet in Bathroom3 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 100mm off it. Make OFFSET at most 0mm.
26. The bathtub in Bathroom3 is in the way of the door between Bathroom3 and Corridor2 as it opens. The door sweeps 700mm into Bathroom3: move one of them.
27. The bathtub in Bathroom3 stands in front of the door between Bathroom3 and Corridor2. Keep 800mm free there to walk through.
28. The bench in Sauna392 is 450mm from the wall in front of it. Keep 600mm free there to sit down and stand up. Its 2 tiers take 1050mm (an upper bench 600mm and a lower one 450mm), and in front of the lowest bathers sit with their feet down and step up: with 600mm there they reach 1650mm from Sauna392_TOP, and Sauna392 has 1500mm. Make DEPTH at most 900mm, or write TIERS=1 with DEPTH=600mm, or stand it on a wall with more floor in front.
29. The bench in Sauna392 stands in front of the door between Bedroom2 and Sauna392. Keep 800mm free there to walk through.
30. BENCH on Sauna392_TOP (OFFSET 0mm, WIDTH 1200mm) stands right in front of the door on Bedroom2_LEFT (OFFSET 600mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
31. The sauna heater in Sauna392 is 50mm from the front of the bench. Keep 600mm free there to sit down and stand up.
32. The wardrobe in Storage259 is 800mm from the wall in front of it. Keep 900mm free there to open its doors.
33. The wardrobe in Storage259 stands in front of the door between Bedroom2 and Storage259, 200mm away. Keep 800mm free there to walk through.
34. The wardrobe in Hall551 stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.

## Glimpse: 45.1

![Glimpse's plan](drawings/glimpse.svg)

1. 25.47 m² (Dining) has no window. Add one in an outer wall (top), for example WINDOW WALL=Dining_TOP OFFSET=500mm WIDTH=1200mm.
2. 43.36 m² (Living) gets no daylight: it has no window, and no outer wall to put one in. Move it to the edge of the plan.
3. On Ground, the way onto Stair1 (UP=TOP) is not at its foot but where the steps are already above the floor. Its foot is at the BOTTOM end: put the opening in the wall across that end, facing up the flight, or in the side wall with its middle within one tread (240mm) of the first step; or change UP.
4. 6.29 m² (Bath3) has no shower or bathtub. Add SHOWER (900mm deep) or BATHTUB (800mm deep).
5. 6.29 m² (Bath3) is too small for a bathroom: it has 1.57 m² (at least 2.5 m²) and it is 1.1m wide (at least 1.4m).
6. Nobody can get to 3.92 m² (Utility392) from outside: its doors lead only to 12.93 m² (Bedroom3), which cannot be reached either.
7. On Ground, the way onto Stair3 (UP=TOP) is not at its foot but where the steps are already above the floor. Its foot is at the BOTTOM end: put the opening in the wall across that end, facing up the flight, or in the side wall with its middle within one tread (79mm) of the first step; or change UP.
8. Stair3 is too steep: its treads are 79mm deep, and they need at least 220mm. It climbs 3m in 15 steps of 200mm over 1.1m of straight flights. Lengthen it along TOP to at least 3.08m clear.
9. Stair3 has no door or opening on Upper, so nobody can leave it there. It is next to no room. Add an OPENING BETWEEN=[...,Stair3] at the TOP end, under STOREY NAME=Upper.
10. Nobody can get to 12.93 m² (Bedroom3) from outside: its doors lead only to 3.92 m² (Utility392), which cannot be reached either.
11. The only way into 12.93 m² (Bedroom3) is through 3.92 m² (Utility392). It is also next to 2.59 m² (Stair3): a door there would avoid this.
12. 12.93 m² (Bedroom3) is too small for a bedroom: it is 1.9m wide (at least 2.1m).
13. The door between 3.16 m² (Corridor) and 43.36 m² (Living) blocks the opening between 3.16 m² (Corridor) and 2.59 m² (Stair3) when it stands open: it covers 700mm of the 900mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
14. The window on Dining_BOTTOM looks into 43.36 m² (Living), not outside. Put it in an outer wall.
15. The window in 25.47 m² (Dining) overlaps the door between 25.47 m² (Dining) and 43.36 m² (Living) by 738mm. It sticks 163mm out of the window's right end. To set it into the window, write WALL=Dining_BOTTOM OFFSET=4200mm in place of BETWEEN, or WIDTH=2763mm on the window; to stand it beside the window, WALL=Dining_BOTTOM OFFSET=5100mm in place of BETWEEN.
16. The window on Living_BOTTOM looks into 6.82 m² (Stair1) and 5.51 m² (Storage1), not outside. Put it in an outer wall.
17. The window in 43.36 m² (Living) (line 44) overlaps the opening between 43.36 m² (Living) and 6.82 m² (Stair1) by 700mm. Only a DOOR is set into a window: move one of them.
18. The window on Living_BOTTOM looks into 7.92 m² (Stair2), not outside. Put it in an outer wall.
19. The window on Living_BOTTOM looks into 7.92 m² (Room792), not outside. Put it in an outer wall.
20. The window on Bedroom2_LEFT looks into 43.36 m² (Living), not outside. Put it in an outer wall.
21. The coffee table in 14.88 m² (Office1) is 500mm from the front of the desk. Keep 900mm free there to pull out the chair and stand up.
22. A nightstand of the bed in 11.96 m² (Bedroom1) stands in front of the door between 43.36 m² (Living) and 11.96 m² (Bedroom1), 650mm away. Keep 800mm free there to walk through.
23. The wardrobe in 11.96 m² (Bedroom1) is only 500mm deep. Clothes on hangers need a DEPTH of at least 600mm; 700mm is usual.
24. The table in 25.47 m² (Dining) stands right against the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
25. The sofa in 43.36 m² (Living) is 400mm from the left side of the table. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least).
26. A chair at the table in 43.36 m² (Living) is 552mm from the corner of the coffee table. Keep 700mm free there to walk past.
27. The table in 43.36 m² (Living) stands in front of the door between 25.47 m² (Dining) and 43.36 m² (Living). Keep 800mm free there to walk through.
28. TABLE on Living_TOP (OFFSET 4800mm, WIDTH 1800mm) stands right in front of the door on Dining_BOTTOM (OFFSET 4363mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
29. The cabinet in 43.36 m² (Living) is 800mm from the right side of the table. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least).
30. The cooktop in 43.36 m² (Living) has too little worktop beside it to put hot pans down: 600mm on its left side and 200mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Move it to OFFSET=8700mm.
31. The bathtub in 5.03 m² (Bath2) is in the way of the door between 5.03 m² (Bath2) and 3.16 m² (Corridor) as it opens. The door sweeps 750mm into 5.03 m² (Bath2): move one of them.
32. The bathtub in 5.03 m² (Bath2) stands in front of the door between 5.03 m² (Bath2) and 3.16 m² (Corridor), 100mm away. Keep 800mm free there to walk through.
33. The toilet in 5.03 m² (Bath2) stands right against the lower side of the bidet. To sit astride a bidet takes 800mm of width, centred on it: keep the toilet 220mm from its side.
34. The sink in 5.03 m² (Bath2) is 200mm from the front of the toilet. Keep 600mm free there to sit down and stand up.
35. The bidet in 5.03 m² (Bath2) overlaps the toilet by 320 x 360mm. Move one of them.
36. The toilet in 6.29 m² (Bath3) is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 175mm off it. Make OFFSET at least 175mm.
37. The toilet in 6.29 m² (Bath3) is 50mm from the front of the sink. Keep 700mm free there to stand at it.
38. The toilet in 6.29 m² (Bath3) stands in front of the door between 6.29 m² (Bath3) and 43.36 m² (Living), 650mm away. Keep 800mm free there to walk through.
39. The sink in 6.29 m² (Bath3) is in the way of the door between 6.29 m² (Bath3) and 43.36 m² (Living) as it opens. Keep it out of OFFSET 475mm-1325mm on that wall.
40. The sink in 6.29 m² (Bath3) is 500mm from the wall in front of it. Keep 700mm free there to stand at it.
41. The sink in 6.29 m² (Bath3) stands in front of the door between 6.29 m² (Bath3) and 43.36 m² (Living). Keep 800mm free there to walk through.
42. The washing machine in 6.29 m² (Bath3) overlaps the toilet by 600 x 450mm. Move one of them.
43. The washing machine in 6.29 m² (Bath3) overlaps the sink by 600 x 100mm. Move one of them.
44. The washing machine in 6.29 m² (Bath3) stands right against the front of the sink. Keep 700mm free there to stand at it.
45. The washing machine in 6.29 m² (Bath3) is 500mm from the wall in front of it. Keep 900mm free there to open its door and load it.
46. The washing machine in 6.29 m² (Bath3) stands in front of the door between 6.29 m² (Bath3) and 43.36 m² (Living), 500mm away. Keep 800mm free there to walk through.
47. The corner shower in 3.92 m² (Utility392) is 217mm from the wall in front of its entry. Keep 700mm free there to step out.
48. The corner shower in 3.92 m² (Utility392) does not stand in a corner of the room: its left end stops 200mm short of the wall beside it; use OFFSET=0mm. (QUADRANT=START puts the corner at its left end.)
49. The bed in 12.93 m² (Bedroom3) stands right against the wall at its foot. Keep 600mm free there to walk round it.
50. The bed in 12.93 m² (Bedroom3) stands in front of the door between 12.93 m² (Bedroom3) and 3.92 m² (Utility392). Keep 800mm free there to walk through.
51. A chair at the desk in 12.93 m² (Bedroom3) overlaps the bed by 450 x 150mm. Move one of them.
52. The desk in 12.93 m² (Bedroom3) stands right against the lower side of the bed. Keep 600mm free there to get in and out and make the bed.
53. The desk in 12.93 m² (Bedroom3) stands in front of the door between 12.93 m² (Bedroom3) and 3.92 m² (Utility392), 700mm away. Keep 800mm free there to walk through.
54. Landing (Landing1) is too small for a hall: it is 0.7m wide (at least 0.9m).
55. Landing (Landing2) is too small for a hall: it is 0.7m wide (at least 0.9m).
56. A wall is 700mm from the opening between 6.82 m² (Stair1) and Landing (Landing1). Keep 800mm free in front of it to walk through.
57. A wall is 700mm from the opening between 7.92 m² (Stair2) and Landing (Landing2). Keep 800mm free in front of it to walk through.

## GPT-6 Luna: 37.7

![GPT-6 Luna's plan](drawings/gpt-6-luna.svg)

1. 0.83 m² of floor between the rooms belongs to no room: grid cell X=[2,3] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
2. 0.28 m² of floor between the rooms belongs to no room: grid cell X=[2,3] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
3. 1.77 m² of floor between the rooms belongs to no room: grid cell X=[3,4] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
4. 0.6 m² of floor between the rooms belongs to no room: grid cell X=[3,4] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
5. 0.73 m² of floor between the rooms belongs to no room: grid cell X=[4,5] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
6. 0.25 m² of floor between the rooms belongs to no room: grid cell X=[4,5] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
7. 2.1 m² of floor between the rooms belongs to no room: grid cell X=[5,6] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
8. 0.72 m² of floor between the rooms belongs to no room: grid cell X=[5,6] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
9. 0.78 m² of floor between the rooms belongs to no room: grid cell X=[6,7] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
10. 0.27 m² of floor between the rooms belongs to no room: grid cell X=[6,7] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
11. 1.05 m² of floor between the rooms belongs to no room: grid cell X=[7,8] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
12. 0.36 m² of floor between the rooms belongs to no room: grid cell X=[7,8] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
13. 0.41 m² of floor between the rooms belongs to no room: grid cell X=[8,9] Y=[4,5]. Add a ROOM there, or MERGE it into one beside it.
14. 0.9 m² of floor between the rooms belongs to no room: grid cell X=[8,9] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
15. 0.31 m² of floor between the rooms belongs to no room: grid cell X=[8,9] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
16. 0.46 m² of floor between the rooms belongs to no room: grid cell X=[9,10] Y=[4,5]. Add a ROOM there, or MERGE it into one beside it.
17. 1.01 m² of floor between the rooms belongs to no room: grid cell X=[9,10] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
18. 0.35 m² of floor between the rooms belongs to no room: grid cell X=[9,10] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
19. 0.15 m² of floor between the rooms belongs to no room: grid cell X=[10,11] Y=[3,4]. Add a ROOM there, or MERGE it into one beside it.
20. 0.31 m² of floor between the rooms belongs to no room: grid cell X=[10,11] Y=[6,7]. Add a ROOM there, or MERGE it into one beside it.
21. 1.6 m² of floor between the rooms belongs to no room: grid cell X=[11,12] Y=[5,6]. Add a ROOM there, or MERGE it into one beside it.
22. Living2 has no window. Add one in an outer wall (bottom), for example WINDOW WALL=Living2_BOTTOM OFFSET=500mm WIDTH=1200mm.
23. Bathroom1 has no sink. Add SINK (600mm deep).
24. Bathroom3 has no sink and no shower or bathtub. Add SINK (600mm deep) and SHOWER (900mm deep) or BATHTUB (800mm deep).
25. Storage5 has no door or opening, so nobody can get in. Add one. It is next to the outside (left, right, bottom, top), Bedroom3 (right).
26. Utility is too small for a utility room: it has 1.23 m² (at least 1.5 m²) and it is 0.7m wide (at least 1m).
27. The only way into Bedroom3 is through Bathroom1.
28. The window on Dining_BOTTOM looks into Living2, not outside. Put it in an outer wall.
29. The window on Living2_TOP looks into Dining, not outside. Put it in an outer wall.
30. The window in Living2 overlaps the window in Dining (line 24) by 2950mm. Move one of them.
31. The door between Dining and Living2 overlaps the window in Dining (line 24) by 350mm. It sticks 550mm out of the window's left end. To set it into the window, write WALL=Dining_BOTTOM OFFSET=650mm in place of BETWEEN, or WIDTH=3550mm and OFFSET=100mm on the window.
32. The door between Dining and Living2 overlaps the window in Living2 by 300mm. It sticks 600mm out of the window's left end. To set it into the window, write WALL=Dining_BOTTOM OFFSET=700mm in place of BETWEEN, or WIDTH=3600mm and OFFSET=100mm on the window.
33. A wall is 700mm from the door between Utility and Bathroom3. Keep 800mm free in front of it to walk through.
34. The door between Storage4 and Entry and the door between Storage4 and Storage3 hit each other when they open. Move one of them, or change its HINGE or OPENING.
35. The table in Dining is too close to a side wall: it needs a space 1400mm wide behind it, and the wall cuts 1380mm off it. If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
36. The bed in Bedroom1 is 400mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed. Move it 200mm away from that wall: OFFSET=600mm.
37. The wardrobe in Bedroom1 stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
38. The bed in Bedroom2 is 500mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed. Move it 100mm away from that wall: OFFSET=600mm.
39. The sofa in Living2 stands in front of the door between Bedroom2 and Living2. Keep 800mm free there to walk through.
40. The sofa in Living2 stands in front of the door between Storage1 and Living2. Keep 800mm free there to walk through.
41. SOFA on Living2_LEFT (OFFSET 0mm, WIDTH 2200mm) stands right in front of the door on Bedroom2_RIGHT (OFFSET 1630mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place. SOFA on Living2_LEFT (OFFSET 0mm, WIDTH 2200mm) stands right in front of the door on Storage1_TOP (OFFSET 100mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
42. A chair at the table in Living2 is 550mm from the front of the sofa. Keep 600mm free there for legs and to stand up.
43. The table in Living2 is too close to a side wall: it needs a space 1500mm wide behind it, and the wall cuts 1480mm off it. If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
44. The shower in Bathroom2 is 150mm from the front of the sink. Keep 700mm free there to stand at it.
45. The bed in Bedroom3 is in the way of the door between Bedroom3 and Bathroom1 as it opens. The door sweeps 700mm into Bedroom3: move one of them.
46. The bed in Bedroom3 is 400mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
47. The bed in Bedroom3 is 460mm from the wall on its upper side. Keep 600mm free there to get in and out and make the bed.
48. The bed in Bedroom3 stands in front of the door between Bedroom3 and Bathroom1, 460mm away. Keep 800mm free there to walk through.
49. The wardrobe in Bedroom3 overlaps the bed by 100 x 300mm. Move one of them.
50. The wardrobe in Bedroom3 stands right against the foot of the bed. Keep 600mm free there to walk round it.
51. The washing machine in Utility is in the way of the door between Utility and Bathroom3 as it opens. The door sweeps 600mm into Utility: move one of them.
52. The washing machine in Utility is 100mm from the wall in front of it. Keep 900mm free there to open its door and load it.
53. The washing machine in Utility stands in front of the door between Utility and Bathroom3, 100mm away. Keep 800mm free there to walk through.

## Qwen3.8 Flash: 36.7

![Qwen3.8 Flash's plan](drawings/qwen3.8-flash.svg)

1. Bathroom2 has no shower or bathtub. Add SHOWER (900mm deep) or BATHTUB (800mm deep).
2. Stair1 is too small for a hall: it is 0.8m wide (at least 0.9m).
3. Stair2 is too small for a hall: it is 0.8m wide (at least 0.9m).
4. Stair3 is too small for a hall: it is 0.8m wide (at least 0.9m).
5. The only way into Bedroom3 is through Bathroom1. It is also next to Landing, Living and Hall: a door there would avoid this.
6. The door between Room792 and Stair2 opens into Stair2, where it gets in the way of people walking past. Make it open into Room792: write BETWEEN=[Stair2,Room792].
7. The window on Bathroom3_RIGHT looks into Stair3, not outside. Put it in an outer wall.
8. The wardrobe in Bedroom1 is 580mm from the corner of the bed. Keep 600mm free there to walk round it.
9. The wardrobe in Bedroom1 stands in front of the window. Tall furniture there blocks the light and the reach to open it: keep it 600mm away.
10. A chair at the desk in Bedroom1 is 330mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.
11. The sofa in Living stands in front of the door between Terrace1 and Living. Keep 800mm free there to walk through.
12. SOFA on Living_LEFT (OFFSET 900mm, WIDTH 2200mm) stands right in front of the door on Terrace1_BOTTOM (OFFSET 100mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
13. The table in Living stands right against the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT] and it may stand against the wall.
14. The bed in Bedroom2 is in the way of the door between Bedroom2 and Office as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
15. The bed in Bedroom2 stands right against the wall on its left side. Keep 600mm free there to get in and out and make the bed.
16. The bed in Bedroom2 stands in front of the door between Bedroom2 and Office. Keep 800mm free there to walk through.
17. The wardrobe in Bedroom2 is 100mm from the right side of the bed. Keep 600mm free there to get in and out and make the bed.
18. The toilet in Bathroom2 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 25mm off it. Make OFFSET at most 1575mm.
19. The bathtub in Bathroom1 stands in front of the door between Bedroom3 and Bathroom1. Keep 800mm free there to walk through.
20. The toilet in Bathroom1 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 25mm off it. Make OFFSET at most 1675mm.
21. The toilet in Bathroom3 is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 125mm off it. Make OFFSET at most 775mm.
22. The bed in Bedroom3 is 200mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
23. The wardrobe in Bedroom3 is 200mm from the upper side of the bed. Keep 600mm free there to get in and out and make the bed.

## Mistral Large 4: 33.3

![Mistral Large 4's plan](drawings/mistral-large-4-0.svg)

1. Dining has no window. Add one in an outer wall (top), for example WINDOW WALL=Dining_TOP OFFSET=500mm WIDTH=1200mm.
2. Bedroom1 has no door or opening, so nobody can get in. Add one. It is next to Dining (left), the outside (right, top), Hall (bottom), WC (bottom).
3. Living gets no daylight: it has no window, and no outer wall to put one in. Move it to the edge of the plan.
4. Hall is too small for a hall: it is 0.6m wide (at least 0.9m).
5. There is no shower next to Sauna. Bathers shower before and after the sauna: add a SHOWER in Hall2, or a door from the sauna to a room with one.
6. A wall is 600mm from the door between Living and Hall. Keep 800mm free in front of it to walk through.
7. A wall is 600mm from the door between Bathroom and Hall. Keep 800mm free in front of it to walk through.
8. A wall is 600mm from the door between WC and Hall. Keep 800mm free in front of it to walk through.
9. The cooktop in Kitchen has too little worktop beside it to put hot pans down: 0mm on its left side and 0mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Put a CABINET at least 300mm wide on one side of it and 380mm on the other, or set it into one CABINET at least 1280mm wide.
10. The fridge in Kitchen stands in front of the opening between Dining and Kitchen. Keep 800mm free there to walk through.
11. The table in Dining stands right against the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT] and it may stand against the wall.
12. The bed in Bedroom1 is 300mm from the wall on its right side. Keep 600mm free there to get in and out and make the bed. Move it 300mm away from that wall: OFFSET=1700mm.
13. The coffee table in Living is 100mm from the front of the sofa. Leave at least 300mm between a coffee table and the seat.
14. The bed in Bedroom2 is 300mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.
15. The bed in Bedroom2 stands in front of the door between Kitchen and Bedroom2. Keep 800mm free there to walk through.
16. BED on Bedroom2_TOP (OFFSET 300mm, WIDTH 2000mm) stands right in front of the door on Kitchen_BOTTOM (OFFSET 100mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
17. The wardrobe in Bedroom2 overlaps the bed by 400 x 100mm. Move one of them.
18. The wardrobe in Bedroom2 stands right against the foot of the bed. Keep 600mm free there to walk round it.
19. The row of coat hooks in Hall is 500mm from the wall in front of it. Keep 700mm free there to reach the coats.
20. The row of coat hooks in Hall hangs in front of the door between Living and Hall, 500mm away. Keep 800mm free there to walk through.
21. The row of coat hooks in Hall hangs in front of the door between Bathroom and Hall. Keep 800mm free there to walk through.
22. HOOKS on Hall_RIGHT (OFFSET 200mm, WIDTH 800mm) stands right in front of the door on Living_RIGHT (OFFSET 100mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the door is in the wrong place. HOOKS on Hall_RIGHT (OFFSET 200mm, WIDTH 800mm) stands right in front of the door on Bathroom_LEFT (OFFSET 100mm, WIDTH 700mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
23. The toilet in Bath2 stands in front of the opening between Bath2 and Wardrobe1, 650mm away. Keep 800mm free there to walk through.
24. The wardrobe in Wardrobe1 stands in front of the opening between Bath2 and Wardrobe1. Keep 800mm free there to walk through.
25. WARDROBE on Wardrobe1_LEFT (OFFSET 0mm, WIDTH 1400mm) stands right in front of the opening on Bath2_RIGHT (OFFSET 100mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the opening is in the wrong place.
26. The wardrobe in Wardrobe2 stands in front of the opening between Wardrobe1 and Wardrobe2. Keep 800mm free there to walk through.
27. WARDROBE on Wardrobe2_LEFT (OFFSET 0mm, WIDTH 1200mm) stands right in front of the opening on Wardrobe1_RIGHT (OFFSET 100mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the opening is in the wrong place.
28. The bench in Sauna is 350mm from the front of the sauna heater. Keep 500mm free there so nothing near it can catch fire. If its manual gives another distance, write that as CLEARANCE on the HEATER.
29. The bench in Sauna stands in front of the door between Hall2 and Sauna. Keep 800mm free there to walk through.
30. BENCH on Sauna_LEFT (OFFSET 0mm, WIDTH 1500mm) stands right in front of the door on Hall2_RIGHT (OFFSET 100mm, WIDTH 700mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
31. The bed in Bedroom3 is in the way of the door between Bedroom3 and Sauna as it opens. The door sweeps 700mm into Bedroom3: move one of them.
32. The bed in Bedroom3 is 400mm from the wall at its foot. Keep 600mm free there to walk round it.
33. The bed in Bedroom3 is 500mm from the wall on its left side. Keep 600mm free there to get in and out and make the bed.
34. The bed in Bedroom3 stands in front of the door between Bedroom3 and Sauna, 500mm away. Keep 800mm free there to walk through.
35. The wardrobe in Bedroom3 overlaps the bed by 200 x 800mm. Move one of them.
36. The wardrobe in Bedroom3 is in the way of the door between Bedroom3 and Sauna as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
37. The wardrobe in Bedroom3 stands right against the foot of the bed. Keep 600mm free there to walk round it.
38. The wardrobe in Bedroom3 stands in front of the door between Bedroom3 and Sauna. Keep 800mm free there to walk through.
39. The wardrobe in Bedroom3 stands in front of the window (line 44). Tall furniture there blocks the light and the reach to open it: keep it 600mm away.

## Gemma 4 31B: 31.3

![Gemma 4 31B's plan](drawings/gemma-4-31b-it.svg)

1. 7.92 m² (Study) has no door or opening, so nobody can get in. Add one. It is next to 5.51 m² (Utility) (left), 6.29 m² (Bath4) (right), 4.57 m² (Terrace) (bottom), 43.36 m² (Living) (top).
2. 7.92 m² (Study) has no window. Add one in an outer wall (bottom), for example WINDOW WALL=Study_BOTTOM OFFSET=500mm WIDTH=1200mm.
3. 6.29 m² (Bath4) has no door or opening, so nobody can get in. Add one. It is next to 7.92 m² (Study) (left), the outside (right), 4.57 m² (Terrace) (bottom), 43.36 m² (Living) (top).
4. 6.29 m² (Bath4) has no sink and no shower or bathtub. Add SINK (600mm deep) and SHOWER (900mm deep) or BATHTUB (800mm deep).
5. Nobody can get to 2.59 m² (HallSmall) from outside: its doors lead only to 12.93 m² (Bed2), which cannot be reached either.
6. Nobody can get to 12.93 m² (Bed2) from outside: its doors lead only to 2.59 m² (HallSmall), which cannot be reached either.
7. 12.93 m² (Bed2) is too small for a bedroom: it has 6.48 m² (at least 6.5 m²).
8. Nobody can get to 11.96 m² (Bath2) from outside: its doors lead only to 43.36 m² (Living), which cannot be reached either.
9. 11.96 m² (Bath2) has no sink and no shower or bathtub. Add SINK (600mm deep) and SHOWER (900mm deep) or BATHTUB (800mm deep).
10. Nobody can get to 43.36 m² (Living) from outside: its doors lead only to 25.47 m² (LivingDining), 11.96 m² (Bath2), which cannot be reached either.
11. 43.36 m² (Living) has no window. Add one in an outer wall (bottom), for example WINDOW WALL=Living_BOTTOM OFFSET=500mm WIDTH=1200mm.
12. Nobody can get to 3.16 m² (HallRight) from outside: its doors lead only to 5.03 m² (Bath3), which cannot be reached either.
13. Nobody can get to 5.03 m² (Bath3) from outside: its doors lead only to 3.16 m² (HallRight), which cannot be reached either.
14. 14.88 m² (Bath1) has no door or opening, so nobody can get in. Add one. It is next to the outside (left, top), 25.47 m² (LivingDining) (right), 11.96 m² (Bath2) (bottom).
15. Nobody can get to 25.47 m² (LivingDining) from outside: its doors lead only to 43.36 m² (Living), which cannot be reached either.
16. 12.95 m² (Bed1) has no door or opening, so nobody can get in. Add one. It is next to 25.47 m² (LivingDining) (left), the outside (right, top), 5.03 m² (Bath3) (bottom).
17. The bed in 12.95 m² (Bed1) is 400mm from the wall at its foot. Keep 600mm free there to walk round it.
18. The bed in 12.95 m² (Bed1) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
19. The bed in 12.93 m² (Bed2) is in the way of the door between 12.93 m² (Bed2) and 2.59 m² (HallSmall) as it opens. The door sweeps 700mm into 12.93 m² (Bed2): move one of them.
20. The bed in 12.93 m² (Bed2) is 400mm from the wall at its foot. Keep 600mm free there to walk round it.
21. The bed in 12.93 m² (Bed2) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
22. The bed in 12.93 m² (Bed2) stands in front of the door between 12.93 m² (Bed2) and 2.59 m² (HallSmall), 400mm away. Keep 800mm free there to walk through.
23. The wardrobe in 12.93 m² (Bed2) overlaps the bed by 800 x 200mm. Move one of them.
24. The wardrobe in 12.93 m² (Bed2) is in the way of the door between 12.93 m² (Bed2) and 2.59 m² (HallSmall) as it opens. The door sweeps 700mm into 12.93 m² (Bed2): move one of them.
25. The wardrobe in 12.93 m² (Bed2) stands right against the foot of the bed. Keep 600mm free there to walk round it.
26. The wardrobe in 12.93 m² (Bed2) stands in front of the door between 12.93 m² (Bed2) and 2.59 m² (HallSmall). Keep 800mm free there to walk through.
27. The cooktop in 25.47 m² (LivingDining) has too little worktop beside it to put hot pans down: 0mm on its lower side and 0mm on its upper side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Put a CABINET at least 300mm wide on one side of it and 380mm on the other, or set it into one CABINET at least 1280mm wide.
28. The bathtub in 14.88 m² (Bath1) stands right against the front of the toilet. Keep 600mm free there to sit down and stand up.
29. The toilet in 14.88 m² (Bath1) overlaps the bathtub by 400 x 700mm. Move one of them.
30. The toilet in 14.88 m² (Bath1) is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 100mm off it. Make OFFSET at least 200mm.

## Inkling 2 Small: 29.6

![Inkling 2 Small's plan](drawings/inkling-2-small.svg)

1. 43.36 m² (Living) gets no daylight: it has no window, and no outer wall to put one in. Move it to the edge of the plan.
2. The door between 25.47 m² (Dining) and 43.36 m² (Living) blocks the door between 14.88 m² (Study) and 25.47 m² (Dining) when it stands open: it covers 600mm of the 700mm you walk through, 150mm from the wall. Write HINGE=LEFT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
3. The door between 3.16 m² (Hall) and 43.36 m² (Living) blocks the door between 12.93 m² (Bedroom3) and 3.16 m² (Hall) when it stands open: it covers 550mm of the 700mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
4. The coffee table in 14.88 m² (Study) is 500mm from the front of the wardrobe. Keep 900mm free there to open its doors.
5. The bed in 12.95 m² (Bedroom1) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed. Move it 100mm away from that wall: OFFSET=600mm.
6. The sofa in 43.36 m² (Living) stands in front of the door between 25.47 m² (Dining) and 43.36 m² (Living), 250mm away. Keep 800mm free there to walk through.
7. The sofa in 43.36 m² (Living) stands in front of the door between 11.96 m² (Bedroom2) and 43.36 m² (Living). Keep 800mm free there to walk through.
8. The sofa in 43.36 m² (Living) stands in front of the opening between 6.82 m² (Hall2) and 43.36 m² (Living), 300mm away. Keep 800mm free there to walk through.
9. SOFA on Living_LEFT (OFFSET 300mm, WIDTH 2400mm) stands right in front of the door on Dining_BOTTOM (OFFSET 100mm, WIDTH 850mm), so nobody can walk through. Either the furniture or the door is in the wrong place. SOFA on Living_LEFT (OFFSET 300mm, WIDTH 2400mm) stands right in front of the door on Bedroom2_RIGHT (OFFSET 100mm, WIDTH 800mm), so nobody can walk through. Either the furniture or the door is in the wrong place. SOFA on Living_LEFT (OFFSET 300mm, WIDTH 2400mm) stands right in front of the opening on Hall2_TOP (OFFSET 100mm, WIDTH 900mm), so nobody can walk through. Either the furniture or the opening is in the wrong place.
10. The table in 43.36 m² (Living) is 400mm from the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT,START] and it may stand against the wall.
11. The cabinet in 43.36 m² (Living) overlaps the table by 100 x 550mm. Move one of them.
12. The cabinet in 43.36 m² (Living) is 650mm from the front of the TV stand. Keep 1200mm free there so nothing stands in front of the screen.
13. The cabinet in 43.36 m² (Living) stands right against the back of the table. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least).
14. The cooktop in 43.36 m² (Living) has too little worktop beside it to put hot pans down: 550mm on its left side and 200mm on its right side. Leave at least 300mm on one side and 380mm on the other, before a sink, a tall unit or a wall. Move it to OFFSET=7500mm.
15. The fridge in 43.36 m² (Living) overlaps the TV stand by 200 x 550mm. Move one of them.
16. The fridge in 43.36 m² (Living) stands right against the front of the TV stand. Keep 1200mm free there so nothing stands in front of the screen.
17. The bathtub in 5.03 m² (Bath1) stands right against the front of the sink. Keep 700mm free there to stand at it.
18. The toilet in 5.03 m² (Bath1) is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 95mm off it. Make OFFSET at least 175mm.
19. The sink in 5.03 m² (Bath1) overlaps the bathtub by 400 x 500mm. Move one of them.
20. The toilet in 6.99 m² (Bath2) is 100mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 100mm).
21. The washing machine in 6.99 m² (Bath2) is 600mm from the front of the shower. Keep 700mm free there to step out, over a width of at least 700mm (now 100mm).
22. The shoe bench in 6.82 m² (Hall2) stands in front of the opening between 6.82 m² (Hall2) and 43.36 m² (Living). Keep 800mm free there to walk through.
23. The wardrobe in 5.51 m² (Dressing) (line 95) is 750mm from the wall in front of it. Keep 900mm free there to open its doors.
24. The wardrobe in 5.51 m² (Dressing) (line 96) overlaps another wardrobe (line 95) by 700 x 100mm. Move one of them.
25. The toilet in 6.29 m² (Bath3) is too close to a side wall: it needs a space 800mm wide in front of it, and the wall cuts 100mm off it. Make OFFSET at most 60mm.
26. The corner shower in 6.29 m² (Bath3) stands right against the front of the washing machine. Keep 900mm free there to open its door and load it.
27. The washing machine in 6.29 m² (Bath3) overlaps the corner shower by 600 x 600mm. Move one of them.
28. The sink in 2.59 m² (Store) is 550mm from the wall in front of it. Keep 1000mm free there to stand at it.
29. The bed in 12.93 m² (Bedroom3) is 450mm from the wall on its right side. Keep 600mm free there to get in and out and make the bed.
30. A chair at the desk in 12.93 m² (Bedroom3) overlaps the bed by 950 x 1000mm. Move one of them.
31. The desk in 12.93 m² (Bedroom3) stands right against the right side of the bed. Keep 600mm free there to get in and out and make the bed.

## Nemotron 3.5 Super VL: 17.5

![Nemotron 3.5 Super VL's plan](drawings/nemotron-3.5-super-vl.svg)

1. Nobody can get to 6.99 m² (Bathroom1) from outside: its doors lead only to 6.82 m² (Storage2), which cannot be reached either.
2. 43.36 m² (Living1) has no window. Add one in an outer wall (left), for example WINDOW WALL=Living1_LEFT OFFSET=500mm WIDTH=1200mm.
3. The only way into 12.93 m² (Bedroom4) is through 3.92 m² (Bathroom3), 2.59 m² (Storage1) or 5.51 m² (Storage3).
4. Nobody can get to 6.82 m² (Storage2) from outside: its doors lead only to 6.99 m² (Bathroom1), which cannot be reached either.
5. The bed in 14.88 m² (Bedroom1) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
6. The bed in 14.88 m² (Bedroom1) stands in front of the door between 25.47 m² (Dining1) and 14.88 m² (Bedroom1). Keep 800mm free there to walk through.
7. The desk in 14.88 m² (Bedroom1) is 344mm from the corner of the bed. Keep 600mm free there to walk round it.
8. The cabinet in 14.88 m² (Bedroom1) is in the way of the door from 14.88 m² (Bedroom1) to the outside as it opens. Keep it out of OFFSET 100mm-1000mm on that wall.
9. The cabinet in 14.88 m² (Bedroom1) stands in front of the door from 14.88 m² (Bedroom1) to the outside. Keep 800mm free there to walk through.
10. The cabinet in 14.88 m² (Bedroom1) stands in front of the door between 11.96 m² (Bedroom2) and 14.88 m² (Bedroom1). Keep 800mm free there to walk through.
11. The bed in 11.96 m² (Bedroom2) is in the way of the door between 11.96 m² (Bedroom2) and 43.36 m² (Living1) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
12. The bed in 11.96 m² (Bedroom2) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
13. The bed in 11.96 m² (Bedroom2) stands in front of the door between 11.96 m² (Bedroom2) and 43.36 m² (Living1). Keep 800mm free there to walk through.
14. The table in 25.47 m² (Dining1) stands right against the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
15. The sofa in 43.36 m² (Living1) stands in front of the door between 11.96 m² (Bedroom2) and 43.36 m² (Living1). Keep 800mm free there to walk through.
16. The table in 43.36 m² (Living1) stands right against the wall behind it. Keep 1100mm free there to pull out a chair and walk past behind it (900mm is the least). Move it 1100mm away from that wall: PADDING=1100mm. If nobody sits on that side, write CHAIRS=[FRONT,START,END] and it may stand against the wall.
17. The TV stand in 43.36 m² (Living1) stands in front of the door between 2.59 m² (Storage1) and 43.36 m² (Living1). Keep 800mm free there to walk through.
18. The bed in 12.95 m² (Bedroom3) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed. Move it 100mm away from that wall: OFFSET=600mm.
19. The bed in 12.95 m² (Bedroom3) stands in front of the door between 3.16 m² (WC1) and 12.95 m² (Bedroom3), 500mm away. Keep 800mm free there to walk through.
20. BED on Bedroom3_RIGHT (OFFSET 500mm, WIDTH 1400mm) stands right in front of the door on WC1_TOP (OFFSET 100mm, WIDTH 700mm), so nobody can walk through. Either the furniture or the door is in the wrong place.
21. The cabinet in 12.95 m² (Bedroom3) is in the way of the door between 12.95 m² (Bedroom3) and 25.47 m² (Dining1) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
22. The cabinet in 12.95 m² (Bedroom3) stands in front of the door between 12.95 m² (Bedroom3) and 25.47 m² (Dining1). Keep 800mm free there to walk through.
23. The cabinet in 12.95 m² (Bedroom3) stands in front of the door between 5.03 m² (Bathroom2) and 12.95 m² (Bedroom3). Keep 800mm free there to walk through.
24. The toilet in 3.16 m² (WC1) stands in front of the door between 6.29 m² (WC2) and 3.16 m² (WC1), 500mm away. Keep 800mm free there to walk through.
25. The bathtub in 5.03 m² (Bathroom2) is in the way of the door between 5.03 m² (Bathroom2) and 43.36 m² (Living1) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
26. The bathtub in 5.03 m² (Bathroom2) stands in front of the door between 5.03 m² (Bathroom2) and 43.36 m² (Living1). Keep 800mm free there to walk through.
27. The bathtub in 5.03 m² (Bathroom2) stands in front of the door between 2.59 m² (Storage1) and 5.03 m² (Bathroom2), 500mm away. Keep 800mm free there to walk through.
28. The bed in 12.93 m² (Bedroom4) is in the way of the door between 12.93 m² (Bedroom4) and 3.92 m² (Bathroom3) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
29. The bed in 12.93 m² (Bedroom4) is 500mm from the wall on its lower side. Keep 600mm free there to get in and out and make the bed.
30. The bed in 12.93 m² (Bedroom4) is 800mm from the front of the cabinet. Keep 1000mm free there to open it and work there.
31. The bed in 12.93 m² (Bedroom4) stands in front of the door between 12.93 m² (Bedroom4) and 3.92 m² (Bathroom3). Keep 800mm free there to walk through.
32. The cabinet in 12.93 m² (Bedroom4) is in the way of the door between 12.93 m² (Bedroom4) and 5.51 m² (Storage3) as it opens. Keep it out of OFFSET 100mm-900mm on that wall.
33. The cabinet in 12.93 m² (Bedroom4) stands in front of the door between 12.93 m² (Bedroom4) and 5.51 m² (Storage3). Keep 800mm free there to walk through.
34. The toilet in 6.29 m² (WC2) stands in front of the door between 3.92 m² (Bathroom3) and 6.29 m² (WC2), 500mm away. Keep 800mm free there to walk through.
35. The toilet in 6.29 m² (WC2) stands in front of the door between 6.29 m² (WC2) and 2.59 m² (Storage1), 700mm away. Keep 800mm free there to walk through.
36. The bathtub in 3.92 m² (Bathroom3) is 600mm from the wall in front of it. Keep 700mm free there to step out, over a width of at least 700mm (now 0mm).
37. The bathtub in 3.92 m² (Bathroom3) stands in front of the door between 12.93 m² (Bedroom4) and 3.92 m² (Bathroom3). Keep 800mm free there to walk through.
38. The sink in 3.92 m² (Bathroom3) stands right against the front of the bathtub. Keep 700mm free there to step out, over a width of at least 700mm (now 0mm).
39. The door between 25.47 m² (Dining1) and 14.88 m² (Bedroom1) blocks the door between 43.36 m² (Living1) and 25.47 m² (Dining1) when it stands open: it covers 550mm of the 800mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
40. The door between 5.03 m² (Bathroom2) and 43.36 m² (Living1) blocks the door between 2.59 m² (Storage1) and 5.03 m² (Bathroom2) when it stands open: it covers 550mm of the 700mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
41. The door between 2.59 m² (Storage1) and 43.36 m² (Living1) blocks the door between 12.93 m² (Bedroom4) and 2.59 m² (Storage1) when it stands open: it covers 550mm of the 700mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
42. The door between 12.95 m² (Bedroom3) and 25.47 m² (Dining1) blocks the door between 5.03 m² (Bathroom2) and 12.95 m² (Bedroom3) when it stands open: it covers 550mm of the 700mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.
43. The door between 6.29 m² (WC2) and 2.59 m² (Storage1) blocks the door between 3.92 m² (Bathroom3) and 6.29 m² (WC2) when it stands open: it covers 450mm of the 600mm you walk through, 150mm from the wall. Write HINGE=RIGHT to hang it on the other side, or write TYPE=POCKET or TYPE=SLIDING.

## Grok 4.7: 0.0

PlanDL refused the plan and can't draw it. What was still wrong after the last round:

- Bathroom1 has no positive interior dimensions after wall thickness is applied.
- Linen has no positive interior dimensions after wall thickness is applied.

## Step 5: 0.0

PlanDL refused the plan and can't draw it. What was still wrong after the last round:

- Kitchen and BathTop overlap.
- HallLeft and Utility overlap.
- HallBottom and Porch overlap.
- CABINET does not fit on Kitchen_TOP at OFFSET 300mm.
- BED with its nightstands does not fit on BedroomBottomCenter_BOTTOM at OFFSET 400mm. BedroomBottomCenter_BOTTOM is 2400mm long: make OFFSET at most 550mm. The nightstands need 450mm before OFFSET and 450mm after the bed on the same wall.
- BED on BedroomRight_BOTTOM (OFFSET 600mm, WIDTH 1600mm) is 2000mm deep, but BedroomRight has only 1100mm of floor in front of it. Make DEPTH at most 1100mm, or put it on another wall.
- BATHTUB on BathTop_BOTTOM (OFFSET 300mm, WIDTH 1500mm) runs 700mm past the end of BathTop's floor along BathTop_BOTTOM. Make WIDTH at most 800mm.
- TOILET does not fit on BathMiddle_TOP at OFFSET 1600mm. BathMiddle_TOP is 1900mm long: make OFFSET at most 1450mm.
- Utility has no wall shared with HallLeft. Utility borders: none.
- Utility has no wall shared with BathBottom. Utility borders: none.
- Porch has no outer wall. Porch borders: none.
- HallBottom has no wall shared with Porch. HallBottom borders: OUTSIDE, Stair, HallRight, Kitchen.
- WC has no wall shared with HallRight. WC borders: Kitchen, OUTSIDE, BedroomTop.
- BathTop has no wall shared with WC. BathTop borders: none.
- BathTop has no wall shared with HallRight. BathTop borders: none.
- BedroomTop has no wall shared with BathTop. BedroomTop borders: TopLiving, OUTSIDE, WC.
- WINDOW does not fit on BedroomRight_RIGHT at OFFSET 300mm with WIDTH 900mm. Usable wall lengths: 1100mm.

## Nova 2 Lite: 0.0

PlanDL refused the plan and can't draw it. What was still wrong after the last round:

- Unexpected character: :.
- Unknown command SCALE.
- Unexpected character: :.
- Unknown command FRAME.
- GRID requires LINES_Y.
- GRID LINES_Y must be a nonempty array of lengths.
- Unknown command LINES_Y.
- Expected =, found X.
- A plan must start with a GRID definition, after its VERSION line.
- A plan requires exactly one GRID definition.

## Command A+: 0.0

The model wrote no plan.

## Ling 3.2 Air: 0.0

The model wrote no plan.
