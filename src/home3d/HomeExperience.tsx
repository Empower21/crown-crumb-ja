'use client';

// Starts the shop and the 3D stall on the server-made markup, and joins them to the site's cart.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCart } from '@/context/CartContext';
import { useGeoPrice } from '@/hooks/useGeoPrice';
import { CurrencySelector } from '@/components/layout/CurrencySelector';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { DeeDeeWidget } from '@/components/chat/DeeDeeWidget';
import { startShop } from './shop';

type Shop = ReturnType<typeof startShop>;

async function start3D(shop: Shop) {
  try {
    const [THREE, box, buffers, room, { startScene }] = await Promise.all([
      import('three'),
      import('three/addons/geometries/RoundedBoxGeometry.js'),
      import('three/addons/utils/BufferGeometryUtils.js'),
      import('three/addons/environments/RoomEnvironment.js'),
      import('./engine/scene'),
    ]);
    // The signs on the stall are painted with this font, so it has to be loaded first.
    const family = getComputedStyle(document.documentElement).getPropertyValue('--font-archivo-black');
    await document.fonts.load(`40px ${family}`).catch(() => {});
    await startScene(
      THREE,
      {
        RoundedBoxGeometry: box.RoundedBoxGeometry,
        mergeGeometries: buffers.mergeGeometries,
        RoomEnvironment: room.RoomEnvironment,
      },
      shop
    );
  } catch (why) {
    console.warn('3D is off:', why);
    document.documentElement.classList.remove('is-3d');
    document.documentElement.classList.add('no-3d');
  }
}

export function HomeExperience() {
  const { addItem, setIsOpen, totalItems } = useCart();
  const { formatGeoPrice } = useGeoPrice();
  const cart = useRef({ addItem, setIsOpen });
  const started = useRef(false);
  const [shop, setShop] = useState<Shop | null>(null);
  const [currencySlot, setCurrencySlot] = useState<HTMLElement | null>(null);
  const [pastStory, setPastStory] = useState(false);

  useEffect(() => {
    cart.current = { addItem, setIsOpen };
  }, [addItem, setIsOpen]);

  useEffect(() => {
    if (started.current) return; // development runs effects twice
    started.current = true;
    const next = startShop({
      add: (lines) => lines.forEach((line) => cart.current.addItem(line)),
      openCart: () => cart.current.setIsOpen(true),
    });
    setShop(next);
    setCurrencySlot(document.getElementById('currency'));
    void start3D(next);
  }, []);

  useEffect(() => shop?.setCount(totalItems), [shop, totalItems]);
  useEffect(() => shop?.setFormat(formatGeoPrice), [shop, formatGeoPrice]);

  // The chat and WhatsApp buttons would cover the stall builder, so they wait until the story is done.
  useEffect(() => {
    const seen = new IntersectionObserver(([story]) => setPastStory(!story.isIntersecting));
    seen.observe(document.querySelector('.story')!);
    return () => seen.disconnect();
  }, []);

  return (
    <>
      {currencySlot && createPortal(<CurrencySelector />, currencySlot)}
      <div hidden={!pastStory}>
        <WhatsAppButton />
        <DeeDeeWidget />
      </div>
    </>
  );
}
