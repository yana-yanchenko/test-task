"use client";
import { useEffect, useState, Suspense } from "react";
import { accountsData } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUp, X } from "lucide-react";
import { Offer, PokemonTcgAccount, PokemonTcgCard, AccountWithOffer } from "@/app/type";

const StatItem = ({ label, value }: { label: string; value: string | number }) => (
    <div className="flex flex-col items-center justify-center px-2 py-1 lg:px-3 bg-white/50 rounded-lg border border-amber-200/50 min-w-[80px] lg:min-w-[100px]">
        <span className="text-[9px] lg:text-[10px] text-[#2D3748]/60 font-semibold uppercase tracking-wider text-center">{label}</span>
        <span className="text-xs lg:text-sm text-[#2D3748] font-bold">{value}</span>
    </div>
);

function CardsContent() {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [selectedCard, setSelectedCard] = useState<PokemonTcgCard | null>(null);
    const searchParams = useSearchParams();
    const id = searchParams.get("id");
    const currentAccount = (accountsData.find(acc => acc.id === id) || accountsData[0]) as AccountWithOffer;

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 300);
        };
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedCard(null);
        };
        window.addEventListener("scroll", handleScroll);
        window.addEventListener("keydown", handleEsc);
        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("keydown", handleEsc);
        };
    }, []);

    useEffect(() => {
        if (selectedCard) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedCard]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <div className="flex min-h-screen flex-col bg-[#F8FCFD] font-sans">
            {/* Sticky Header */}
            <header className="sticky top-0 z-50 w-full bg-gradient-to-b from-[#F0F8FB] to-[#E8F4F8]/95 backdrop-blur-md border-b border-amber-300/30 shadow-sm px-4 py-2 lg:py-3">
                <div className="max-w-7xl mx-auto space-y-2 lg:space-y-3">
                    {/* Row 1 */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 lg:gap-4">
                        <div className="flex items-center gap-2 lg:gap-4 shrink-0 w-full lg:w-auto">
                            <Link href="/">
                                <Button variant="ghost" size="sm" className="h-8 w-8 lg:h-9 lg:w-auto gap-2 text-[#2D3748] hover:bg-amber-100/50 p-0 lg:px-3">
                                    <ArrowLeft className="w-4 h-4" />
                                    <span className="hidden lg:inline">Back</span>
                                </Button>
                            </Link>
                            <div className="flex items-center flex-1 lg:flex-none justify-between lg:justify-start gap-2 lg:gap-3 bg-slate-900 px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl border border-slate-700 shadow-lg overflow-hidden">
                                <div className="flex items-center gap-2 lg:gap-3">
                                    <span className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:inline">Account ID</span>
                                    <span className="text-xs lg:text-sm font-black text-white truncate max-w-[80px] sm:max-w-none">{currentAccount.id}</span>
                                </div>
                                <div className="h-4 w-px bg-slate-700 mx-0.5 lg:mx-1" />
                                <span className="text-xs lg:text-sm font-black text-amber-400 shrink-0">{currentAccount.price}</span>
                                <div className="h-4 w-px bg-slate-700 mx-0.5 lg:mx-1" />
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] lg:text-xs font-bold text-slate-400 uppercase tracking-widest hidden sm:inline">Status</span>
                                    <span className="text-[10px] lg:text-sm font-black text-emerald-400 uppercase shrink-0">{currentAccount.status}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 flex-1">
                            <StatItem label="Level" value={currentAccount.level} />
                            <StatItem label="Gold" value={currentAccount.pokemonGold} />
                            <StatItem label="Shinedust" value={currentAccount.shinedust} />
                            <StatItem label="Tickets" value={currentAccount.shopTickets} />
                            <StatItem label="Tokens" value={currentAccount.tradeTokens} />
                            <StatItem label="Pack HG" value={currentAccount.packHourglasses} />
                            <StatItem label="Wonder HG" value={currentAccount.wonderHourglasses} />
                            <StatItem label="Event HG" value={currentAccount.eventHourglasses} />
                            <StatItem label="Trade HG" value={currentAccount.tradeHourglasses} />
                            <StatItem label="Total Cards" value={currentAccount.stats?.totalCards || 0} />
                            <StatItem label="Total Shiny" value={currentAccount.stats?.totalShiny || 0} />
                            <StatItem label="Days" value={currentAccount.stats?.days || 0} />
                            <StatItem label="Game Type" value={currentAccount.gameType || "N/A"} />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[9px] lg:text-[10px] text-slate-500 font-mono bg-white/30 p-2 rounded-lg border border-amber-100/50">
                        <span>Created: {new Date(currentAccount.createdAt).toLocaleString()}</span>
                        <span>Updated: {new Date(currentAccount.updatedAt).toLocaleString()}</span>
                        <span className="hidden sm:inline">Game Type ID: {currentAccount.gameTypeId || "N/A"}</span>
                        <span className="hidden sm:inline">Currency: {String(currentAccount.currency || "N/A")}</span>
                        <span className="hidden sm:inline">Amount (Cents): {currentAccount.amountCents || 0}</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4 sm:p-6 lg:p-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                        {(currentAccount.cards || []).map((card, idx) => (
                            <div 
                                key={idx} 
                                onClick={() => setSelectedCard(card)}
                                className="space-y-3 group bg-white/40 p-2 rounded-xl border border-amber-100/50 hover:bg-white/60 transition-colors shadow-xs cursor-pointer"
                            >
                                <Avatar className="w-full h-auto aspect-[3/4] bg-white transform-gpu transition-all duration-300 ease-out group-hover:scale-[1.04] group-hover:shadow-xl rounded-lg border border-amber-200/30 overflow-hidden">
                                    <AvatarImage className="object-cover w-full h-full" src={card.src} alt={`card-${idx + 1}`} />
                                    <AvatarFallback className="aspect-[3/4]">IMG</AvatarFallback>
                                </Avatar>
                                <div className="flex justify-between items-center px-1">
                                    <span className="text-[10px] font-bold text-[#2D3748]/60 uppercase tracking-tighter">Rarity {card.rarity}</span>
                                    <div className="flex">
                                        {[...Array(Number(card.rarity))].map((_, i) => (
                                            <div key={i} className="w-1.5 h-1.5 rounded-full bg-amber-400 ml-0.5" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Back to top button */}
            {showScrollTop && (
                <Button
                    onClick={scrollToTop}
                    size="icon"
                    className="fixed bottom-6 right-6 z-50 rounded-full shadow-lg bg-[#FFD230] hover:bg-[#FFD230]/90 text-[#2D3748] animate-in fade-in zoom-in duration-300"
                >
                    <ArrowUp className="w-5 h-5" />
                </Button>
            )}

            {/* Modal */}
            {selectedCard && (
                <div 
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
                    onClick={() => setSelectedCard(null)}
                >
                    <div 
                        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button 
                            onClick={() => setSelectedCard(null)}
                            className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full text-slate-600 hover:bg-white hover:text-black transition-colors shadow-sm"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-1/2 p-6">
                                <div className="aspect-[3/4] relative rounded-xl overflow-hidden border border-amber-100 shadow-inner bg-slate-50">
                                    <img 
                                        src={selectedCard.src} 
                                        alt={selectedCard.name} 
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2 p-6 flex flex-col justify-center">
                                <div className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-2xl font-black text-[#2D3748]">{selectedCard.name}</h3>
                                            <p className="text-xs text-slate-400 font-mono">ID: {selectedCard.id}</p>
                                            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-full border border-amber-200 w-fit mt-1">
                                                <span className="text-xs font-bold text-amber-700 uppercase">Rarity {selectedCard.rarity}</span>
                                                <div className="flex">
                                                    {[...Array(Number(selectedCard.rarity))].map((_, i) => (
                                                        <div key={i} className="w-2 h-2 rounded-full bg-amber-400 ml-0.5" />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Set ID</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.setId}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Type</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.isTrainer ? "Trainer" : "Pokemon"}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Ability</span>
                                                <span className="text-sm font-bold text-slate-700 block">{selectedCard.hasAbility ? "Yes" : "No"}</span>
                                            </div>
                                            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                                <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Status</span>
                                                <span className="text-sm font-medium text-emerald-600 block">Collected</span>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-slate-100">
                                            <h4 className="text-[10px] font-bold text-slate-400 uppercase mb-2">System Information</h4>
                                            <div className="space-y-1 text-[10px] text-slate-500">
                                                <p>Created: {new Date(selectedCard.createdAt).toLocaleString()} {selectedCard.createdBy && `by ${selectedCard.createdBy}`}</p>
                                                <p>Updated: {new Date(selectedCard.updatedAt).toLocaleString()} {selectedCard.updatedBy && `by ${selectedCard.updatedBy}`}</p>
                                                <p>Deleted: {selectedCard.deleted ? "Yes" : "No"} {selectedCard.deletedAt && `at ${new Date(selectedCard.deletedAt).toLocaleString()}`}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function CardsPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#F8FCFD]">Loading...</div>}>
            <CardsContent />
        </Suspense>
    );
}
