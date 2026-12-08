---
slug: total-warfare
order: 3
title: Total Warfare
status: In Progress
description: This project was my first experience with online multiplayer using Photon Pun 2, a sci-fi 3rd person RTS game. I implemented core mechanics like base building, resource gathering, and unit orders, though the project was not fully finished and only basic features were completed.
image: /assets/images/TotalWarfare.png
tech:
  - Unity
  - C#
  - URP
  - Photon Pun 2
date: March - April 2024
duration: 5 weeks
teamSize: 1 developer
role: Solo Developer
githubUrl: https://github.com/VincentvBruggen/Total-Warfare
liveUrl: https://nt4p.itch.io/total-warfare
---

## About This Project

This project was my first experience with online multiplayer game development using Photon PUN 2. I was creating a sci-fi themed 3rd person RTS game with working online multiplayer where players could build bases, gather resources, and use their armies to defeat the enemy. I was able to implement core gameplay mechanics such as building placement and ordering units; however, due to time constraints, the project was not completed and remains a work in progress.

## Key Features

- Online multiplayer using Photon PUN 2
- Real-Time Strategy (RTS) style unit movement and commands
- Basic building placement system
- Fog of war implementation

## Gameplay Video

https://youtu.be/cpAd7SIUvVU?si=YsqBbw2HBgq9YtpU

## Code Implementation

```csharp title="Unit Selection Logic" collapsible
public void OnSelect(InputAction.CallbackContext context)
{
    if (!context.performed) return;
    if (!GameManager.instance.isGameStarted) { return; }

    Vector3 position = Mouse.current.position.ReadValue();
    Ray ray = Camera.main.ScreenPointToRay(position);
    if (Physics.Raycast(ray, out RaycastHit hit))
    {
        ISelectable selectable = hit.collider.GetComponent<ISelectable>();
        PhotonView selectablePhotonView = hit.collider.GetComponent<PhotonView>();

        if (selectable == null || selectablePhotonView == null)
        {
            if (EventSystem.current.IsPointerOverGameObject()) { return; }

            foreach (GameObject unit in selectedUnits)
            {
                unit.GetComponent<ISelectable>().OnDeselect(gameObject);
            }
            selectedUnits.Clear();
            return;
        }

        GameObject selectedUnit = hit.collider.gameObject;

        if (Keyboard.current.shiftKey.IsPressed())
        {
            if (!selectedUnits.Contains(selectedUnit))
            {
                selectedUnits.Add(selectedUnit);
                selectable.OnSelect(gameObject);
            }
            else
            {
                selectedUnits.Remove(selectedUnit);
                selectable.OnDeselect(gameObject);
            }
        }
        else
        {
            foreach (GameObject unit in selectedUnits)
            {
                unit.GetComponent<ISelectable>().OnDeselect(gameObject);
            }

            selectedUnits.Clear();
            if (!selectedUnits.Contains(selectedUnit))
            {
                selectedUnits.Add(selectedUnit);
                selectable.OnSelect(gameObject);
            }
        }
    }
}
```

This code snippet illustrates the logic for selecting units in the game. It handles both single selection and multi-selection using the Shift key, as well as deselection when clicking on empty space or other non-selectable objects. Called on Left Click.

```csharp title="Unit Ordering System" collapsible
private void SendingOrder(OrderBase order, BaseUnit unit)
{
    if (!Keyboard.current.shiftKey.isPressed) // check if shift is pressed, if not then clear orders and reset unit states
    {
        foreach (OrderBase script in unit.GetComponents<OrderBase>())
        {
            script.status = Node.Status.Success;
        }

        if (unit.ordersList.Count > 0)
        {
            unit.ordersList[0].status = Node.Status.Success;
            unit.ordersList[0].enabled = false;
            unit.ordersList.Clear();
        }
        unit.orderTargetPositions.Clear();

        unit.state = UnitState.Idle;
    }

    if (unit.ordersList.Count == 0)
    {
        foreach (OrderBase script in unit.GetComponents<OrderBase>())
        {
            script.status = Node.Status.Success;
        }
    }

    unit.SendOrder(order, targetPosition); // send order to the unit, with target position if needed
}
```

This code snippet demonstrates the logic for sending orders to units in the game. It checks if the Shift key is pressed to determine whether to queue orders or replace existing ones, and handles clearing orders and resetting unit states accordingly.

## Technical Challenges

- Implementing online multiplayer where players can place objects while playing
- Networking players so that they cannot see each other unless visible in the fog of war

## What I Learned

- Gained experience with the Photon PUN 2 framework for multiplayer games
- Learned fundamental concepts of network authority and state synchronization
- Developed a deeper understanding of the challenges in designing and building RTS games
