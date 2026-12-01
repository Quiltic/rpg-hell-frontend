---
title: Combat
order: 5
tags: []
---

# Combat

Combat is split up into Rounds, with each Round lasting 10 seconds. To start you must do [Initative](#initative), though how your GM handles this may varies. Then when a character (player or NPC) start their turn, they take effects from Arts or afflctions then roll their [COMBAT DICE](#actiondice). These dice can be used to activate Traits, Arts, and [actions](#commonactions).

## Initiative

All creatures in combat must roll Initiative to see when they may do their Actions in Combat.
This value is calculated by rolling a d12 then adding the characters SPEED. Ties are decided based on the creatures base Speed (highest first). Players always win if speeds are the same.
Whichever creature has the highest Initiative goes first. Once all creatures have gone the Round is over and it goes back to being the first creatures turn.

The world and vehicles (earthquakes, neutral NPC's, carts, and other creature related actions) always go last in Initiative.

## Action Dice

At the beginning of your turn you roll an amount of dice based on your **COMBAT DICE**. At level 1 you have 4 **COMBAT DICE** and get an extra COMBAT DICE every even level (2, 4, 6, 8, 10, etc.).
You can spend these dice to do actions in Combat. Every action asks for a different amount of dice, denoted next to the Action as a number of ⚂. Depending on the action taken the values for the dice may or may not matter.
: For example, when you try to Grapple it requires you to give it ⚂⚂, or two dice. These dice values do not matter as you will always do its effect. On the other hand to 'Flex' asks ⚂, one dice, but requires a 6 to do its effect in combat.

Attacks and Contests count as ⚂⚂ (2 dice), Movement counts as ⚂ (1 dice), and Arts have varying amounts, which are stated inside them.

## Common Actions

_These are actions every creature has access to._

::definitions{name="move"}

::definitions{name="attack"}

::definitions{name="grapple"}

::definitions{name="push"}

::definitions{name="stealth"}

::definitions{name="lock a dice"}

::definitions{name="activate an art"}

::definitions{name="hunker down"}

::definitions{name="overwatch"}

::definitions{name="use a non-attack item"}

::definitions{name="help"}

## Health and Damage

Your Health is how much you can take before you are put on Death's Door, and is calculated by <span style="font-family: monospace; font-size: 1.3em">Health = Level + 4\*Body + 3\*Mind + 2\*Soul</span>


### Attacks and Dodge

Attacks almost always cost ⚂⚂ or sometimes ⚂+3. Adding these values together gives the Attack Sum. If the **dice given** total 7 or less you get the Attack Bonus, if it totals 11 or higher you get the Attack Downside (if it has one). Again these values are not the Attack Sum just the dice given.
When someone is Attacked they roll 1d12 + DODGE. If they **roll higher** than the Attack Sum then they do not get Hit. If they roll **equal or less** than the Attack Sum they are Hit and take any On Hit effects. 
If they roll a 12 on the dice they never get hit regardless of Attack Sum. 
If they roll a 1 on the dice they are Crit and take the On Hit twice!

*Attack Bonuses and Downsides can stack with themselves and each other.*

### Shielding

When someone takes damage, they reduce it by their SHIELDING, to a minimum of 1.
For instance if you were to take 4 damage but have 1 Shielding then you only take 3 damage. Alternatively if you take 1 damage and have 1 Shielding you still take 1 damage.
Certain effects, such as Burn, fall damage, and the Attack Bonus from Axes, ignore Shielding. 


### Going to 0 and Death's Door

When you are put at 0 or less health you do not immediately die. Rather, you gain a stack of **Death's Door** and while you are at 0 or less health you are **Bleeding Out**. _When you heal while having negative health you act as though you had 0 health._ If your health is reduced to negative of your Max Health you gain 2 stacks of Death's Door.
::definitions{name="bleeding out"}

While you have stacks of Death's Door you gain a specific ailment.
::definitions{name="death's door"}

### Fall Damage

If you fall from more than 3 tiles up you take damage equal to how many tiles you have fallen. For example if you fell from 3 tiles you take no damage, but if you fall from 7 tiles up you would take 7 damage. This damage ignores Shielding and counts as Physical Damage.

### Knockback Damage

If you are knocked back into non-destructible surface (wall) you take Physical damage for every tile you do not move. For example; if you get knocked back 5 tiles and hit a wall after 2 tiles you take 3 damage. 

## Cover

While a creature is behind something that is covering at least half of them they gain some amount of Protection.

-   Half Cover \- Gain +1 Dodge against non-Area Attacks made from the other side of the cover.
-   Complete Cover (a wall) \- You can't be targeted by non-Area effects made from the other side of the cover.

## Optional Rules

_These rules are entirely optional and may be chosen or banned by the players/gm._

### Slower Healing/Rest

At the end of a Rest players only lose one stack of Death's Door and Exhaustion instead of all stacks.

### Popcorn Initiative

When doing combat it is popular to do a form of turn order called Popcorn Initiative. Here players and GM take turns doing turns while in combat. This is mostly done for a more dynamic and story driven combat experience.

To do Popcorn Initiative the table rolls Initiative as normal. Highest goes first. If that is a player the GM then does a NPC's turn. Otherwise if its an NPC a player may choose to go next. Players must decide themselves who will go. Once an NPC or player has gone this round they must wait until all other players and NPC's have gone to do their next turn.

### Flanking

When you do a Melee Attack against a target that has at least one Ally on the other side of the target you gain the Attack Bonus on the Attack.
