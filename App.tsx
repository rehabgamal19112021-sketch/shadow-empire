import { useState } from 'react';
import { AuthGate } from './components/AuthGate';
import { AchievementsView } from './components/AchievementsView';
import { CasinoView } from './components/CasinoView';
import { CharacterSelectScreen } from './components/CharacterSelectScreen';
import { ChatView } from './components/ChatView';
import { GangsView } from './components/GangsView';
import { HomeDashboard } from './components/HomeDashboard';
import { InventoryView } from './components/InventoryView';
import { LeaderboardView } from './components/LeaderboardView';
import { MailboxView } from './components/MailboxView';
import { MenuHubView } from './components/MenuHubView';
import { MissionsView } from './components/MissionsView';
import { PlayerHud } from './components/PlayerHud';
import { RechargeModal } from './components/RechargeModal';
import { ShopsView } from './components/ShopsView';
import { TrainingView } from './components/TrainingView';
import { useGameState } from './hooks/useGameState';
import { ChatChannel, GameTab } from './types/game';

function GameApp() {
  const [activeTab, setActiveTab] = useState<GameTab>('home');
  const [activeChatChannel, setActiveChatChannel] = useState<ChatChannel>('public_general');
  const [rechargeOpen, setRechargeOpen] = useState(false);

  const openChatChannel = (channel: ChatChannel) => {
    setActiveChatChannel(channel);
    setActiveTab('chat');
  };

  const {
    state,
    selectedCharacter,
    caps,
    effectiveStats,
    playerLevel,
    currentLevelXp,
    nextLevelXp,
    currentRank,
    nextRank,
    currentPvpRank,
    pvpRankPosition,
    gearPrestige,
    totalPrestige,
    jailBribeCost,
    energySecondsRemaining,
    jailSecondsRemaining,
    cooldownByMode,
    pvpPowerBreakdown,
    gangStats,
    gangWarRemainingMs,
    lastOutcome,
    setLastOutcome,
    lastPvpOutcome,
    setLastPvpOutcome,
    lastCasinoResult,
    toastMessage,
    unclaimedAchievementsCount,
    unclaimedMailCount,
    selectCharacter,
    getPreviousMissionBonus,
    getMissionPrestigeBonus,
    getMissionSuccessChance,
    getAchievementProgress,
    executeMission,
    payJailBribe,
    createGang,
    recruitGangMember,
    promoteGangMember,
    demoteGangMember,
    setGangMemberRank,
    kickGangMember,
    getPvpKillChance,
    canAttackRivalPlayer,
    attackRivalPlayer,
    getGangWarWinChance,
    startRandomGangWar,
    computeWarMemberKillChance,
    attackInGangWar,
    runSimultaneousGangWarVolley,
    concludeGangWarNow,
    closeFinishedGangWar,
    playCasinoGame,
    trainStat,
    buyItem,
    equipItem,
    unequipSlot,
    useConsumable,
    sellItem,
    rechargeDiamonds,
    claimAchievement,
    recoverAtClinic,
    toggleDemoAccount,
    updateAlias,
    sendChatMessage,
    claimMailReward,
    claimAllMailRewards,
    toggleSound,
    resetGame,
  } = useGameState();

  if (!state.selectedCharacterId || !selectedCharacter) {
    return (
      <>
        <CharacterSelectScreen onSelectCharacter={selectCharacter} />
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed bottom-5 left-5 z-50 px-4 py-3 rounded-xl border shadow-xl text-xs sm:text-sm font-semibold ${
              toastMessage.tone === 'success'
                ? 'bg-[#101C16] border-[#10B981]/50 text-[#6EE7B7]'
                : toastMessage.tone === 'error'
                ? 'bg-[#221215] border-[#EF4444]/50 text-[#FCA5A5]'
                : 'bg-[#1B1810] border-[#D4AF37]/50 text-[#E8C75E]'
            }`}
          >
            {toastMessage.text}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#F3EFE6] flex flex-col pb-20">
      <PlayerHud
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenRecharge={() => setRechargeOpen(true)}
        isDemoAccount={state.isDemoAccount}
        alias={state.alias}
        health={state.health}
        maxHealth={caps.maxHealth}
        energy={state.energy}
        maxEnergy={caps.maxEnergy}
        courage={state.courage}
        maxCourage={caps.maxCourage}
        jailSecondsRemaining={jailSecondsRemaining}
        cash={state.cash}
        diamonds={state.diamonds}
        playerLevel={playerLevel}
        totalPrestige={totalPrestige}
        currentRank={currentRank}
        unclaimedAchievementsCount={unclaimedAchievementsCount}
        unclaimedMailCount={unclaimedMailCount}
        soundEnabled={state.soundEnabled}
        onToggleSound={toggleSound}
      />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        {activeTab === 'home' && (
          <HomeDashboard
            state={state}
            character={selectedCharacter}
            caps={caps}
            effectiveStats={effectiveStats}
            playerLevel={playerLevel}
            currentLevelXp={currentLevelXp}
            nextLevelXp={nextLevelXp}
            currentRank={currentRank}
            nextRank={nextRank}
            totalPrestige={totalPrestige}
            gearPrestige={gearPrestige}
            jailSecondsRemaining={jailSecondsRemaining}
            jailBribeCost={jailBribeCost}
            cooldownByMode={cooldownByMode}
            gangStats={gangStats}
            gangWarRemainingMs={gangWarRemainingMs}
            energySecondsRemaining={energySecondsRemaining}
            unclaimedMailCount={unclaimedMailCount}
            onNavigate={setActiveTab}
            onOpenChatChannel={openChatChannel}
            onUnequipSlot={unequipSlot}
            onPayJailBribe={payJailBribe}
            onRecoverAtClinic={recoverAtClinic}
            onUpdateAlias={updateAlias}
          />
        )}

        {(activeTab === 'crimes' || activeTab === 'cars' || activeTab === 'street_fight') && (
          <MissionsView
            mode={
              activeTab === 'cars'
                ? 'car'
                : activeTab === 'street_fight'
                ? 'street_fight'
                : 'crime'
            }
            onChangeMode={(newMode) =>
              setActiveTab(
                newMode === 'car'
                  ? 'cars'
                  : newMode === 'street_fight'
                  ? 'street_fight'
                  : 'crimes'
              )
            }
            state={state}
            playerLevel={playerLevel}
            currentRank={currentRank}
            totalPrestige={totalPrestige}
            jailSecondsRemaining={jailSecondsRemaining}
            jailBribeCost={jailBribeCost}
            cooldownByMode={cooldownByMode}
            lastOutcome={lastOutcome}
            onDismissOutcome={() => setLastOutcome(null)}
            getPreviousMissionBonus={getPreviousMissionBonus}
            getMissionPrestigeBonus={getMissionPrestigeBonus}
            getMissionSuccessChance={getMissionSuccessChance}
            onExecuteMission={executeMission}
            onPayJailBribe={payJailBribe}
            onRecoverAtClinic={recoverAtClinic}
            onNavigateToGangs={() => setActiveTab('gangs')}
          />
        )}

        {activeTab === 'gangs' && (
          <GangsView
            state={state}
            playerLevel={playerLevel}
            totalPrestige={totalPrestige}
            currentPvpRank={currentPvpRank}
            jailSecondsRemaining={jailSecondsRemaining}
            pvpPowerBreakdown={pvpPowerBreakdown}
            gangStats={gangStats}
            gangWarRemainingMs={gangWarRemainingMs}
            lastPvpOutcome={lastPvpOutcome}
            onDismissPvpOutcome={() => setLastPvpOutcome(null)}
            onCreateGang={createGang}
            onRecruitMember={recruitGangMember}
            onPromoteMember={promoteGangMember}
            onDemoteMember={demoteGangMember}
            onSetMemberRank={setGangMemberRank}
            onKickMember={kickGangMember}
            getPvpKillChance={getPvpKillChance}
            canAttackRivalPlayer={canAttackRivalPlayer}
            onAttackRival={attackRivalPlayer}
            getGangWarWinChance={getGangWarWinChance}
            onStartRandomGangWar={startRandomGangWar}
            computeWarMemberKillChance={computeWarMemberKillChance}
            onAttackInWar={attackInGangWar}
            onRunWarVolley={runSimultaneousGangWarVolley}
            onConcludeWarNow={concludeGangWarNow}
            onCloseFinishedWar={closeFinishedGangWar}
            onSendGangChat={(text) => sendChatMessage('gang', text)}
            onOpenMailbox={() => setActiveTab('mail')}
          />
        )}

        {activeTab === 'casino' && (
          <CasinoView
            state={state}
            character={selectedCharacter}
            lastResult={lastCasinoResult}
            onPlayCasino={playCasinoGame}
          />
        )}

        {activeTab === 'training' && (
          <TrainingView
            state={state}
            caps={caps}
            effectiveStats={effectiveStats}
            onTrain={trainStat}
          />
        )}

        {(activeTab === 'shop' || activeTab === 'diamond_shop') && (
          <ShopsView
            mode={activeTab === 'diamond_shop' ? 'diamond' : 'cash'}
            onChangeMode={(newMode) =>
              setActiveTab(newMode === 'diamond' ? 'diamond_shop' : 'shop')
            }
            state={state}
            playerLevel={playerLevel}
            onBuyItem={buyItem}
            onOpenRecharge={() => setRechargeOpen(true)}
            onQuickRechargePack={rechargeDiamonds}
          />
        )}

        {activeTab === 'inventory' && (
          <InventoryView
            state={state}
            onEquipItem={equipItem}
            onUnequipSlot={unequipSlot}
            onUseConsumable={useConsumable}
            onSellItem={sellItem}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'achievements' && (
          <AchievementsView
            state={state}
            getAchievementProgress={getAchievementProgress}
            onClaimAchievement={claimAchievement}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            state={state}
            character={selectedCharacter}
            playerLevel={playerLevel}
            totalPrestige={totalPrestige}
            currentRank={currentRank}
          />
        )}

        {activeTab === 'chat' && (
          <ChatView
            state={state}
            activeChannel={activeChatChannel}
            onChangeChannel={setActiveChatChannel}
            onSendMessage={sendChatMessage}
            onNavigateToGangs={() => setActiveTab('gangs')}
          />
        )}

        {activeTab === 'mail' && (
          <MailboxView
            state={state}
            currentPvpRank={currentPvpRank}
            pvpRankPosition={pvpRankPosition}
            unclaimedMailCount={unclaimedMailCount}
            onClaimMail={claimMailReward}
            onClaimAllMail={claimAllMailRewards}
            onNavigateToPvp={() => setActiveTab('gangs')}
          />
        )}

        {activeTab === 'menu' && (
          <MenuHubView
            state={state}
            playerLevel={playerLevel}
            totalPrestige={totalPrestige}
            currentRank={currentRank}
            onNavigate={setActiveTab}
            onOpenRecharge={() => setRechargeOpen(true)}
            onToggleDemoAccount={toggleDemoAccount}
            onResetGame={() => {
              resetGame();
              setActiveTab('home');
            }}
          />
        )}
      </main>

      <RechargeModal
        isOpen={rechargeOpen}
        onClose={() => setRechargeOpen(false)}
        currentDiamonds={state.diamonds}
        onConfirmRecharge={rechargeDiamonds}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-16 right-4 z-50 px-4 py-3 rounded-xl border shadow-xl text-xs sm:text-sm font-semibold ${
            toastMessage.tone === 'success'
              ? 'bg-[#101C16] border-[#10B981]/50 text-[#6EE7B7]'
              : toastMessage.tone === 'error'
              ? 'bg-[#221215] border-[#EF4444]/50 text-[#FCA5A5]'
              : 'bg-[#1B1810] border-[#D4AF37]/50 text-[#E8C75E]'
          }`}
        >
          {toastMessage.text}
        </div>
      )}
    </div>
  );
}


export default function App() {
  return <AuthGate><GameApp /></AuthGate>;
}
