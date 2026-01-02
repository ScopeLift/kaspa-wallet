<template>
  <q-layout view="lHh Lpr lFf" class="bg-black">
    <q-page-container>
      <q-page class="q-pa-md text-green">
        <div class="text-center">
          <h1 class="text-h3 text-weight-bold q-mb-lg" style="text-shadow: 0 0 15px #00ff99;">
            Kaspa Nexus 💚
          </h1>

          <!-- Core Buttons -->
          <div class="q-mb-lg">
            <q-btn color="green" text-color="black" label="Send KAS / Tokens" class="q-mx-sm" />
            <q-btn color="green" text-color="black" label="Receive" class="q-mx-sm" />
            <q-btn color="green" text-color="black" label="Mint KRC20" class="q-mx-sm" />
          </div>

          <!-- Kasbot Mode -->
          <q-card class="bg-dark q-my-lg" dark bordered style="border: 3px solid #00ff99;">
            <q-card-section>
              <h2 class="text-center">Kasbot Mode 🚀</h2>
              <p>Fast mint/buy/sell KRC20 memecoins</p>
              <q-input dark filled label="Search Token" />
              <q-btn color="green" text-color="black" label="Mint Token" class="full-width q-my-sm" />
              <q-btn color="green" text-color="black" label="Buy Floor" class="full-width q-my-sm" />
              <q-btn color="green" text-color="black" label="Sell" class="full-width q-my-sm" />
              <p>Pro Snipe Mode (priority): 1 KAS fee</p>
              <q-img src="https://api.qrserver.com/v1/create-qr-code/?data=kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n&size=200x200" width="200px" class="q-my-md" />
              <q-btn color="green" text-color="black" label="Unlock Pro Snipe (1 KAS)" class="full-width" />
            </q-card-section>
          </q-card>

          <!-- Buy KAS with Visa Card -->
          <q-card class="bg-dark q-my-lg" dark bordered style="border: 3px solid #00ff99;">
            <q-card-section>
              <h2 class="text-center">Buy KAS with Visa Card 💳</h2>
              <p>Direct fiat to your wallet</p>
              <q-btn color="green" text-color="black" label="Bitget (Zero Fees Often)" class="full-width q-my-sm" @click="window.open('https://bitget.com/buy-kaspa')" />
              <q-btn color="green" text-color="black" label="ChangeNOW (No Sign-Up)" class="full-width q-my-sm" @click="window.open('https://changenow.io/buy/kaspa')" />
              <q-btn color="green" text-color="black" label="MEXC" class="full-width q-my-sm" @click="window.open('https://mexc.com/buy-crypto')" />
              <q-btn color="green" text-color="black" label="Kraken" class="full-width q-my-sm" @click="window.open('https://kraken.com')" />
            </q-card-section>
          </q-card>

          <!-- Premium Subscription -->
          <q-card class="bg-dark q-my-lg" dark bordered style="border: 3px solid #00ff99;">
            <q-card-section>
              <h2 class="text-center">Premium (5 KAS/month)</h2>
              <p>Alerts • Analytics • Themes • Priority Support</p>
              <q-img src="https://api.qrserver.com/v1/create-qr-code/?data=kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n&size=200x200" width="200px" class="q-my-md" />
              <p class="text-weight-bold">kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n</p>
              <q-btn color="green" text-color="black" label="Activate Premium" class="full-width" />
            </q-card-section>
          </q-card>

          <!-- Merchant POS Mode -->
          <q-card class="bg-dark q-my-lg" dark bordered style="border: 3px solid #00ff99;">
            <q-card-section>
              <h2 class="text-center">Merchant POS Mode (20 KAS one-time)</h2>
              <p>Accept KAS in your store • QR generator • Daily reports</p>
              <q-img src="https://api.qrserver.com/v1/create-qr-code/?data=kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n&size=200x200" width="200px" class="q-my-md" />
              <q-btn color="green" text-color="black" label="Activate Merchant Mode" class="full-width" />
            </q-card-section>
          </q-card>

          <!-- Voluntary Tip Hub -->
          <q-card class="bg-dark q-my-lg" dark bordered style="border: 3px solid #00ff99;">
            <q-card-section>
              <h2 class="text-center">Tip Hub 💚</h2>
              <p>Tips fuel motivation & updates – any amount appreciated!</p>
              <q-img src="https://api.qrserver.com/v1/create-qr-code/?data=kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n&size=200x200" width="200px" class="q-my-md" />
              <p class="text-weight-bold">kaspa:qze86v7kk5ryycayt4d2js6lrxw732w5yxkg8ka6euaq2u9q338s2z56vjq7n</p>
              <q-btn color="green" text-color="black" label="Copy Address & Tip" class="full-width" />
            </q-card-section>
          </q-card>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<script setup>
// No script needed for static layout – wallet functions can be added later if needed
</script>

<style scoped>
.bg-black { background: #000 !important; }
.text-green { color: #00ff99 !important; }
</style>