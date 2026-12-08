---
slug: ballpit-chase
order: 2
title: Ballpit Chase
status: Completed
description: This project was my first dive into local multiplayer game development using Unity's Input System instead of the Input Manager. I created a fast-paced pvp arcade game where players fight to not be the last tagger when the timer runs out.
image: /assets/images/ballpit.png
imageClassName: small-image
tech:
  - Unity
  - C#
  - URP
  - Shader Graph
tools:
  - VFX Graph
  - Input System
date: November - December 2024
duration: 4 weeks
teamSize: 2 developers, 3 artists
role: Lead Gameplay Programmer
githubUrl: https://github.com/GLU-Gaming/Ballpit-Chase
liveUrl: https://joahvds.itch.io/ballpit-chase
---

## About This Project

Ballpit Chase was my first actual venture into local multiplayer game development, in which I used Unity's new Input System to achieve a smooth and responsive gameplay experience. Ballpit Chase is a 4-player local multiplayer game where players play tag in a vibrant ball pit arena. Each player controls a colorful character trying to avoid being tagged by the assigned tagger while navigating through obstacles and interactive elements. The game features dynamic arenas, smooth character controls, and engaging visual feedback for a better game feel.

## Key Features

- 4-player local multiplayer using Unity's Input System
- Dynamic arena with interactive elements and obstacles
- Smooth character controller with responsive movement
- Visual feedback system for player states (tagged/safe)
- Countdown timer with tension-building audio cues
- Custom shader effects for player highlighting and various other effects

## Gameplay & Screenshots

https://youtu.be/uPHAsQa7ArY?si=MnfodplQverjYHCx

![Ballpit Chase screenshot 1](/projectAssets/1/images/BallpitScreenshot1.png) ![Ballpit Chase screenshot 2](/projectAssets/1/images/BallpitScreenshot2.png) ![Ballpit Chase screenshot 3](/projectAssets/1/images/BallpitScreenshot3.png) ![Ballpit Chase screenshot 4](/projectAssets/1/images/BallpitScreenshot4.png) ![Ballpit Chase screenshot 5](/projectAssets/1/images/BallpitScreenshot5.png)

## Code Implementation

```csharp title="Player Tagging Mechanic" collapsible
private void OnCollisionEnter(Collision collision)
{
    PlayerManager otherPlayer = collision.collider.GetComponent<PlayerManager>();
    if (isTagger && !stunned)
    {
        if (collision.collider.CompareTag("Player"))
        {
            isTagger = false;
            StartCoroutine(RunAwayBuff());
            FindObjectOfType<AudioManager>().Play("Tag");
            StartCoroutine(otherPlayer.Tagged());
        }
    }

    if (collision.gameObject.CompareTag("Ladder"))
    {
        anim.SetTrigger("Ladder");
    }
}

public IEnumerator RunAwayBuff()
{
    SpeedBuff();
    yield return new WaitForSeconds(runAwayTime);
    isBuffed = false;
    moveSpeed -= speedBuff;
}

public IEnumerator Tagged()
{
    isTagger = true;
    stunned = true;
    anim.SetBool("Stun", true);
    yield return new WaitForSeconds(stunTime);
    stunned = false;
    anim.SetBool("Stun", false);
}

private void SpeedBuff()
{
    if (!isBuffed)
    {
        moveSpeed += speedBuff;
        isBuffed = true;
    }
}
```

This script handles the core tagging mechanic, which the entire game revolves around. When a player is tagged, they become the new tagger and are stunned. The old tagger gains a speed buff, and visual effects occur to indicate the tagger change.

![Player tagging gameplay](/projectAssets/1/videos/tagged.gif)

```csharp title="Shadow Projection Script" collapsible
public class Shadow : MonoBehaviour
{
    [SerializeField] Transform origin;
    [SerializeField] LayerMask layermask;

    void Update()
    {
        RaycastHit hit;
        Ray ray = new Ray(origin.position, Vector3.down);

        Physics.Raycast(ray, out hit, Mathf.Infinity, layermask);

        if (hit.collider != null)
        {
            transform.position = hit.point;
            transform.position += Vector3.up * 0.2f;
        }
    }
}
```

This is very important for the gameplay experience as it helps visualize the player's landing when airborne. As a bonus, it can also visualize the currently tagged player by changing its color.

![Shadow projection preview](/projectAssets/1/images/shadow.png)

## Technical Challenges

- Mastering Unity's new Input System for local multiplayer controls
- Ensuring fair gameplay mechanics where players appropriately gain buffs and debuffs
- Creating intuitive visual feedback that works with the chaos of multiplayer action

## What I Learned

- Mastered Unity's Input System and its advantages over the legacy Input Manager
- Gained experience in local multiplayer game design and balancing
- Learned the importance of playtesting with real players early and often
- Developed skills in creating visual effects using the VFX Graph and Shader Graph
